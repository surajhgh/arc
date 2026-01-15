module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/Desktop/archana/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/Desktop/archana/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/Desktop/archana/app/not-found.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/Desktop/archana/app/not-found.tsx [app-rsc] (ecmascript)"));
}),
"[project]/Desktop/archana/content/blog-posts.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "blogPosts",
    ()=>blogPosts
]);
const blogPosts = [
    {
        slug: "understanding-anxiety-and-finding-calm",
        title: "Understanding Anxiety and Finding Calm",
        excerpt: "Learn how anxiety shows up in everyday life and explore practical, evidence-based strategies to gently reduce its hold.",
        date: "2025-01-05",
        readingTime: "6 min read",
        content: [
            "Anxiety is a natural human response designed to protect us from perceived threats. It becomes difficult when it stops being protective and starts limiting how we live, work, and relate to others.",
            "Many people describe their anxiety as a constant sense of \"what if\" – a busy mind that rarely rests. You might notice racing thoughts, trouble sleeping, a tight chest, or a tendency to overthink every decision.",
            "In therapy, we begin by understanding your anxiety with compassion rather than judgment. We explore triggers, patterns of thinking, and the ways your body responds to stress.",
            "Evidence-based approaches such as Cognitive Behavioural Therapy (CBT), grounding techniques, and gentle exposure can help you gradually reclaim a sense of calm and agency.",
            "Over time, the goal is not to remove anxiety entirely, but to build a steadier inner foundation so that anxious thoughts no longer control your choices or define your self-worth."
        ]
    },
    {
        slug: "small-steps-for-emotional-well-being",
        title: "Small Steps for Emotional Well-Being",
        excerpt: "Emotional well-being is not a destination but an ongoing relationship with yourself. Small, consistent steps can create meaningful change.",
        date: "2025-02-02",
        readingTime: "5 min read",
        content: [
            "Many people believe that emotional well-being requires dramatic changes. In reality, it often grows from smaller, sustainable shifts that honour your current capacity.",
            "Simple practices such as checking in with your emotions, naming what you feel, and allowing those feelings without criticism can significantly reduce inner tension.",
            "Therapy provides a safe, confidential space to notice recurring patterns in your relationships, boundaries, and self-talk.",
            "Together, we can design realistic routines that support sleep, movement, connection, and rest – the foundations of emotional health.",
            "When you approach yourself with patience and kindness rather than pressure, you create the conditions in which genuine growth becomes possible."
        ]
    },
    {
        slug: "healing-from-stress-and-burnout",
        title: "Healing from Stress and Burnout",
        excerpt: "Burnout does not happen overnight. It develops quietly as we ignore our limits. Recognising the signs early allows room for healing.",
        date: "2025-03-10",
        readingTime: "7 min read",
        content: [
            "Chronic stress can leave you feeling exhausted, disconnected, and unable to enjoy the parts of life that once mattered to you.",
            "Burnout often shows up as emotional numbness, irritability, reduced concentration, and a sense of being on autopilot.",
            "In therapy, we explore the expectations, roles, and responsibilities that contribute to your stress, as well as the beliefs that make it hard to rest or ask for support.",
            "We work collaboratively to create healthier boundaries, deepen self-care practices, and gently rebuild your energy.",
            "Healing from burnout is not about becoming more productive; it is about restoring your sense of self, dignity, and choice."
        ]
    }
];
}),
"[project]/Desktop/archana/app/blog/[slug]/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>BlogPostPage,
    "generateMetadata",
    ()=>generateMetadata,
    "generateStaticParams",
    ()=>generateStaticParams
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$archana$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/archana/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$archana$2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Desktop/archana/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$archana$2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/archana/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$archana$2f$content$2f$blog$2d$posts$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/archana/content/blog-posts.ts [app-rsc] (ecmascript)");
;
;
;
function generateStaticParams() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$archana$2f$content$2f$blog$2d$posts$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["blogPosts"].map((post)=>({
            slug: post.slug
        }));
}
async function generateMetadata({ params }) {
    const { slug } = await params;
    const post = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$archana$2f$content$2f$blog$2d$posts$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["blogPosts"].find((p)=>p.slug === slug);
    if (!post) {
        return {
            title: "Blog post not found – Archana Yogi"
        };
    }
    return {
        title: `${post.title} – Blog by Archana Yogi`,
        description: post.excerpt
    };
}
async function BlogPostPage({ params }) {
    const { slug } = await params;
    const post = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$archana$2f$content$2f$blog$2d$posts$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["blogPosts"].find((p)=>p.slug === slug);
    if (!post) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$archana$2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$archana$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
        className: "space-y-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$archana$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "space-y-3 border-b border-slate-200 pb-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$archana$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs uppercase tracking-[0.18em] text-primary-700",
                        children: "Mental health"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/archana/app/blog/[slug]/page.tsx",
                        lineNumber: 38,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$archana$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl",
                        children: post.title
                    }, void 0, false, {
                        fileName: "[project]/Desktop/archana/app/blog/[slug]/page.tsx",
                        lineNumber: 41,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$archana$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap items-center gap-3 text-xs text-slate-500",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$archana$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: new Date(post.date).toLocaleDateString()
                            }, void 0, false, {
                                fileName: "[project]/Desktop/archana/app/blog/[slug]/page.tsx",
                                lineNumber: 45,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$archana$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "•"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/archana/app/blog/[slug]/page.tsx",
                                lineNumber: 46,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$archana$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: post.readingTime
                            }, void 0, false, {
                                fileName: "[project]/Desktop/archana/app/blog/[slug]/page.tsx",
                                lineNumber: 47,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/archana/app/blog/[slug]/page.tsx",
                        lineNumber: 44,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/archana/app/blog/[slug]/page.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$archana$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-4 text-sm leading-relaxed text-slate-700",
                children: post.content.map((paragraph, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$archana$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: paragraph
                    }, index, false, {
                        fileName: "[project]/Desktop/archana/app/blog/[slug]/page.tsx",
                        lineNumber: 53,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/Desktop/archana/app/blog/[slug]/page.tsx",
                lineNumber: 51,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/archana/app/blog/[slug]/page.tsx",
        lineNumber: 36,
        columnNumber: 5
    }, this);
}
}),
"[project]/Desktop/archana/app/blog/[slug]/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/Desktop/archana/app/blog/[slug]/page.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__f81e0b0e._.js.map