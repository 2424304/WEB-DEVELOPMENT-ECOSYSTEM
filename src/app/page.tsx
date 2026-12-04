"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/wdle/Navbar";
import { Footer } from "@/components/wdle/Footer";
import { Home } from "@/components/wdle/views/Home";
import { Curriculum, ModuleDetail } from "@/components/wdle/views/Curriculum";
import { Handbook, VisualsLibrary } from "@/components/wdle/views/Handbook";
import { Practice, Assessments } from "@/components/wdle/views/Practice";
import { ProjectsList, ProjectDetail, TemplatesView } from "@/components/wdle/views/Projects";
import { DeploymentHub, ResourcesView } from "@/components/wdle/views/Reference";
import { FacultyView, Dashboard, SearchView, NotFound } from "@/components/wdle/views/Faculty";
import { AuthView } from "@/components/wdle/views/Account";
import { RolePicker } from "@/components/wdle/views/RolePicker";
import { TeacherConsole } from "@/components/wdle/views/TeacherConsole";
import { AuthProvider, useAuth } from "@/hooks/use-auth";
import { useProgress } from "@/hooks/use-progress";

interface Route {
  view: string;
  param?: string;
  param2?: string;
}

const VIEWS = new Set([
  "home", "curriculum", "module", "lesson", "handbook", "visuals", "practice", "assessments",
  "assessment", "projects", "project", "templates", "template", "deployment", "resources",
  "faculty", "dashboard", "search", "login", "register", "role", "teacher",
]);

/** Friendly name for the sticky back button. */
const BACK_LABELS: Record<string, string> = {
  home: "Home", curriculum: "Learning Paths", module: "Module", lesson: "Lesson",
  handbook: "Handbook", visuals: "Concept Visuals", practice: "Practice",
  assessments: "Assessments", assessment: "Quiz", projects: "Projects", project: "Project",
  templates: "Templates", template: "Template", deployment: "Deployment Hub",
  resources: "Resources", faculty: "Faculty", dashboard: "Dashboard", search: "Search",
  login: "Log in", register: "Sign up", role: "Who are you?", teacher: "Faculty Console",
};

export default function Page() {
  return (
    <AuthProvider>
      <WDLEApp />
    </AuthProvider>
  );
}

function WDLEApp() {
  const [route, setRoute] = useState<Route>({ view: "home" });
  const { user } = useAuth();
  const { progress, loaded, toggleLesson, toggleExercise, toggleWeekly, saveQuizScore, toggleSavedProject, reset } = useProgress();

  const navigate = useCallback((view: string, param?: string, param2?: string) => {
    if (!VIEWS.has(view)) {
      setRoute({ view: "notfound" });
      return;
    }
    setRoute({ view, param, param2 });
  }, []);

  // ---- Back-arrow history: remembers the trail of views in this session ----
  // The stack mirrors `route` via React's render-time state adjustment pattern
  // (no refs, no setState inside effects).
  const routeKey = useCallback((r: Route) => [r.view, r.param ?? "", r.param2 ?? ""].join("/"), []);
  const [nav, setNav] = useState<{ stack: Route[]; route: Route }>({
    stack: [{ view: "home" }],
    route: { view: "home" },
  });

  if (routeKey(nav.route) !== routeKey(route)) {
    const cur = nav.stack[nav.stack.length - 1];
    const candidate = nav.stack[nav.stack.length - 2] ?? null;
    let stack: Route[];
    if (candidate && routeKey(route) === routeKey(candidate)) {
      stack = nav.stack.slice(0, -1); // moved back — pop the current view
    } else if (routeKey(cur) === routeKey(route)) {
      stack = nav.stack; // same page, new params object — keep stack
    } else {
      stack = [...nav.stack, route].slice(-60); // moved forward — push
    }
    setNav({ stack, route });
  }

  const backTarget =
    route.view !== "home" && nav.stack.length > 1 ? nav.stack[nav.stack.length - 2] : null;

  const goBack = useCallback(() => {
    if (!backTarget) return;
    navigate(backTarget.view, backTarget.param, backTarget.param2);
  }, [backTarget, navigate]);

  // ---- Silent learning-time heartbeat (60s while the tab is visible) ----
  useEffect(() => {
    if (!user) return;
    const id = setInterval(() => {
      if (document.visibilityState === "visible") {
        fetch("/api/track/time", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ seconds: 60 }),
        }).catch(() => undefined);
      }
    }, 60_000);
    return () => clearInterval(id);
  }, [user]);

  // Reflect the current view in the URL hash so deep links + back button work
  useEffect(() => {
    const fromHash = () => {
      const [view, param, param2] = decodeURIComponent(window.location.hash.replace(/^#/, "")).split("/");
      if (!view) {
        setRoute({ view: "home" });
      } else if (VIEWS.has(view)) {
        setRoute({ view, param, param2 });
      } else {
        setRoute({ view: "notfound" });
      }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    const hash = [route.view, route.param ?? "", route.param2 ?? ""].filter((s, i) => i === 0 || s !== "").join("/");
    if (window.location.hash.replace(/^#/, "") !== hash) {
      window.history.replaceState(null, "", `#${hash}`);
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    document.title =
      route.view === "home"
        ? "WDLE — Website Development Learning Ecosystem | DSVV"
        : `WDLE — ${route.view.charAt(0).toUpperCase() + route.view.slice(1)}`;
  }, [route, loaded]);

  const openSearch = useCallback(() => navigate("search"), [navigate]);

  const render = () => {
    if (!loaded) {
      return (
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="flex flex-col items-center gap-3" role="status" aria-live="polite">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-electric-200 border-t-electric-600" />
            <p className="text-sm text-slate-500">Loading your learning ecosystem…</p>
          </div>
        </div>
      );
    }
    switch (route.view) {
      case "home":
        return <Home navigate={navigate} />;
      case "curriculum":
        return <Curriculum navigate={navigate} progress={progress} />;
      case "module":
        return <ModuleDetail moduleId={route.param ?? ""} navigate={navigate} progress={progress} />;
      case "lesson":
        return (
          <Handbook
            moduleId={route.param}
            lessonId={route.param2}
            navigate={navigate}
            progress={progress}
            toggleLesson={toggleLesson}
          />
        );
      case "handbook":
        return <Handbook navigate={navigate} progress={progress} toggleLesson={toggleLesson} />;
      case "visuals":
        return <VisualsLibrary />;
      case "practice":
        return (
          <Practice
            initialTopic={route.param}
            progress={progress}
            toggleExercise={toggleExercise}
            toggleWeekly={toggleWeekly}
          />
        );
      case "assessments":
        return <Assessments navigate={navigate} progress={progress} saveQuizScore={saveQuizScore} />;
      case "assessment":
        return <Assessments assessmentId={route.param} navigate={navigate} progress={progress} saveQuizScore={saveQuizScore} />;
      case "projects":
        return <ProjectsList navigate={navigate} progress={progress} toggleSaved={toggleSavedProject} />;
      case "project":
        return <ProjectDetail projectId={route.param ?? ""} navigate={navigate} progress={progress} toggleSaved={toggleSavedProject} />;
      case "templates":
        return <TemplatesView navigate={navigate} />;
      case "template":
        return <TemplatesView templateId={route.param} navigate={navigate} />;
      case "deployment":
        return <DeploymentHub navigate={navigate} />;
      case "resources":
        return <ResourcesView initialTab={route.param} />;
      case "faculty":
        return <FacultyView navigate={navigate} />;
      case "dashboard":
        return <Dashboard navigate={navigate} progress={progress} reset={reset} />;
      case "search":
        return <SearchView navigate={navigate} initialQuery={route.param} />;
      case "login":
        return <AuthView key="login" mode="login" navigate={navigate} />;
      case "register":
        return <AuthView key="register" mode="register" navigate={navigate} />;
      case "role":
        return user ? <RolePicker navigate={navigate} /> : <AuthView key="login" mode="login" navigate={navigate} />;
      case "teacher":
        return user?.role === "teacher" ? <TeacherConsole navigate={navigate} /> : <NotFound navigate={navigate} />;
      default:
        return <NotFound navigate={navigate} />;
    }
  };

  const currentNav = route.view;

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-800">
      <Navbar current={currentNav} navigate={navigate} onSearch={openSearch} />
      {backTarget && (
        <div className="sticky top-16 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center px-4 py-2 sm:px-6">
            <button
              onClick={goBack}
              aria-label={`Go back to ${BACK_LABELS[backTarget.view] ?? "previous page"}`}
              className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition-colors hover:border-electric-300 hover:text-electric-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-400"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
              Back to {BACK_LABELS[backTarget.view] ?? "previous page"}
            </button>
          </div>
        </div>
      )}
      <main id="main-content" className="flex-1">
        {render()}
      </main>
      <Footer navigate={navigate} />
    </div>
  );
}
