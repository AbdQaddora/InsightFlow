"use client"
import { useActionState, useCallback, useTransition } from "react";

const useServerAction = (actionFromProps, initialState = null) => {
    const [isPending, startTransition] = useTransition();
    const [state, action, isActionPending] = useActionState(
        actionFromProps,
        initialState,
    );
    const actionFunction = useCallback(
        (...args) => startTransition(() => action(...args)),
        [action, startTransition],
    );

    return [state, actionFunction, isPending, isActionPending];
};

export default useServerAction;