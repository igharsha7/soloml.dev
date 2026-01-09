import { defineDocumentType, makeSource } from "contentlayer2/source-files"

export const Project = defineDocumentType(() => ({
    name: "Project",
    filePathPattern: "projects/**/*.mdx",
    contentType: "mdx",
    fields: {
        title: {
            type: "string",
            required: true,
        },
        description: {
            type: "string",
            required: true,
        },
        tags: {
            type: "list",
            of: { type: "string" },
            required: true,
        },
        status: {
            type: "enum",
            options: ["shipped", "in-progress", "archived"],
            default: "shipped",
        },
        year: {
            type: "string",
            required: true,
        },
        stars: {
            type: "number",
            default: 0,
        },
        forks: {
            type: "number",
            default: 0,
        },
        url: {
            type: "string",
            required: true,
        },
        homepage: {
            type: "string",
        },
        featured: {
            type: "boolean",
            default: false,
        },
        highlight: {
            type: "boolean",
            default: false,
        },
        order: {
            type: "number",
            default: 99,
        },
    },
    computedFields: {
        slug: {
            type: "string",
            resolve: (doc) => doc._raw.flattenedPath.replace("projects/", ""),
        },
    },
}))

export default makeSource({
    contentDirPath: "content",
    documentTypes: [Project],
})
