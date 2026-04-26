"use server"

import { createServerClient } from "@/lib/supabase/server"

export const loginWithEmailAndPassword = async (_, { email, password }) => {
    const supabase = await createServerClient();
    const res = await supabase.auth.signInWithPassword({
        email,
        password,
    })

    if (res.error) {
        return {
            status: false,
            message: res.error.message,
            code: res.error.code
        }
    }


    return {
        status: true,
        ...res
    };
}

export const singUpWithEmailAndPassword = async (_, { email, password }) => {
    const supabase = await createServerClient();
    const res = await supabase.auth.signUp({
        email,
        password,
    })

    if (res.error) {
        return {
            status: false,
            message: res.error.message,
            code: res.error.code
        }
    }

    return {
        status: true,
        ...res?.data?.user
    };
}


export const loginWithOath2 = async () => {

}
