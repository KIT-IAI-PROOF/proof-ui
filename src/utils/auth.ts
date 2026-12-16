import {AuthProviderProps} from "react-oidc-context";
import {OidcClientSettings, User, WebStorageStateStore} from "oidc-client-ts";
import {DEFAULT_SETTINGS} from "./settings.ts";

const redirectUri: string = import.meta.env.DEV ? window.location.origin : DEFAULT_SETTINGS.redirectUri;

export const authConfig: AuthProviderProps = {
    authority: DEFAULT_SETTINGS.baseUrlKeycloak,
    client_id: DEFAULT_SETTINGS.keycloakClient,
    redirect_uri: redirectUri,
    post_logout_redirect_uri: redirectUri,
    response_type: "code",
    response_mode: "query",
    scope: "openid profile roles",
    loadUserInfo: true,
    stateStore: new WebStorageStateStore({store: window.sessionStorage}),
    userStore: new WebStorageStateStore({store: window.sessionStorage}),
    automaticSilentRenew: true,
    onSigninCallback: (user: User | void): void => {
        if (user) {
            const url: string = user.state as string;
            window.history.replaceState({}, window.document.title, window.location.origin + window.location.pathname);
            window.location.href = url || "/";
        }
    }
};

export const isAdmin = (user: User): boolean => {
    const profile: any = user.profile;
    return profile.realm_access.roles.includes("ADMIN")
}

export const isUser = (user: User): boolean => {
    const profile: any = user.profile;
    return profile.realm_access.roles.includes("USER")
}

export const getUser: () => (User | null) = (): User | null => {
    const oidcStorage: string | null = sessionStorage.getItem(`oidc.user:${(authConfig as OidcClientSettings).authority}:${(authConfig as OidcClientSettings).client_id}`);
    if (!oidcStorage) {
        return null;
    }
    return User.fromStorageString(oidcStorage);
};