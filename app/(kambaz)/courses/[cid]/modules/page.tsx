"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import Module from "./Module";
import Lesson from "./Lesson";
import ModulesControls from "./ModulesControls";
import {
  useModulesStore,
  type CourseModule,
} from "../../../store/moduleStore";
import * as client from "../../client";

export default function Modules() {
  const { cid } = useParams();
  const courseId = String(cid);
  const modules = useModulesStore((state) => state.modules);
  const setModules = useModulesStore((state) => state.setModules);
  const deleteModule = useModulesStore((state) => state.deleteModule);

  const onRemoveModule = async (moduleId: string) => {
    await client.deleteModule(moduleId);
    deleteModule(moduleId);
  };

  const updateModule = useModulesStore((state) => state.updateModule);
  const onUpdateModule = async (module: CourseModule) => {
    // The server replies with updateOne's status ({ acknowledged, modifiedCount }),
    // not the module, so the cache is updated with the module that was saved.
    await client.updateModule(module);
    updateModule(module);
  };

  useEffect(() => {
    const load = async () => {
      setModules(await client.findModulesForCourse(courseId));
    };
    load();
  }, [courseId, setModules]);

  return (
    <div>
      <ModulesControls />
      <ul id="wd-modules" className="m-0 list-none p-0">
        {modules
          .filter((module) => module.course === courseId)
          .map((module) => (
            <Module
              key={module._id}
              moduleId={module._id}
              title={module.name}
              editing={module.editing}
              onRename={(name) =>
                onUpdateModule({ ...module, name, editing: false })
              }
              onRemove={onRemoveModule}
            >
              {module.lessons?.map((lesson) => (
                <Lesson key={lesson._id} title={lesson.name} />
              ))}
            </Module>
          ))}
      </ul>
    </div>
  );
}
