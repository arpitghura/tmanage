import { useEffect, useMemo } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { selectWorkspace } from "@/redux/slices/userSlice";
import { useGetWorkspacesQuery, type Workspace } from "@/redux/queries/workspace.query";

const WorkspaceSwitcher = () => {
  const dispatch = useAppDispatch();
  const userId = useAppSelector((state) => state.user.userId || "");
  const selectedWorkspaceId = useAppSelector((state) => state.user.selectedWorkspaceId || "");
  const { data, isLoading, isError } = useGetWorkspacesQuery(userId, { skip: !userId });
  const workspaces = useMemo(
    () => (data?.statusCode === "0" ? data.data : []),
    [data]
  );

  useEffect(() => {
    if (workspaces.length === 0) return;

    const selectedWorkspace = workspaces.find(({ id }) => id === selectedWorkspaceId);
    if (selectedWorkspace) return;

    const personalWorkspace = workspaces.find(({ type }) => type === "personal");
    if (personalWorkspace) {
      dispatch(selectWorkspace({ id: personalWorkspace.id, type: personalWorkspace.type }));
    }
  }, [dispatch, selectedWorkspaceId, workspaces]);

  const handleChange = (workspaceId: string) => {
    const workspace = workspaces.find(({ id }) => id === workspaceId) as Workspace | undefined;
    if (workspace) dispatch(selectWorkspace({ id: workspace.id, type: workspace.type }));
  };

  return (
    <label className="flex items-center gap-2 text-sm text-gray-600">
      <span className="sr-only">Active workspace</span>
      <select
        aria-label="Active workspace"
        value={selectedWorkspaceId || workspaces.find(({ type }) => type === "personal")?.id || ""}
        onChange={(event) => handleChange(event.target.value)}
        disabled={isLoading || isError || workspaces.length === 0}
        className="max-w-52 rounded-md border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-800 outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
      >
        {isLoading && <option value="">Loading workspaces…</option>}
        {isError && <option value="">Workspaces unavailable</option>}
        {!isLoading && !isError && workspaces.map((workspace) => (
          <option key={workspace.id} value={workspace.id}>
            {workspace.type === "personal" ? "Personal" : workspace.name}
          </option>
        ))}
      </select>
    </label>
  );
};

export default WorkspaceSwitcher;
