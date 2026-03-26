const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api";

export const apiFetch = async (endpoint: string, options: any = {}) => {
    const token = typeof window !== 'undefined' ? localStorage.getItem("token") : null;
    
    const headers = {
        "Content-Type": "application/json",
        ...(token ? { "Authorization": `Bearer ${token}` } : {}),
        ...options.headers,
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers,
    });

    if (!response.ok) {
        if (response.status === 401) {
            // Handle unauthorized (redirect or clear token)
            localStorage.removeItem("token");
        }
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Something went wrong");
    }

    return response.json();
};

export const authApi = {
    login: (credentials: any) => apiFetch("/auth/login", { 
        method: "POST", 
        body: JSON.stringify(credentials) 
    }),
    signup: (data: any) => apiFetch("/auth/signup", { 
        method: "POST", 
        body: JSON.stringify(data) 
    }),
};

export const attendanceApi = {
    getDailyStats: () => apiFetch("/reports/stats"),
    getDailyReport: (date?: string) => apiFetch(`/reports/daily${date ? `?date=${date}` : ""}`),
};
