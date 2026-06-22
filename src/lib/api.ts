import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const projectsDirectory = path.join(process.cwd(), 'projects');

// Generic function to get slugs from a directory
export function getSlugsFromDirectory(dir: string) {
    if (!fs.existsSync(dir)) {
        return [];
    }
    return fs.readdirSync(dir).filter(file => file.endsWith('.md'));
}

// ------ Projects API ------

export function getProjectSlugs() {
    return getSlugsFromDirectory(projectsDirectory);
}

export function getProjectBySlug(slug: string): import('./types').Project {
    const realSlug = slug.replace(/\.md$/, '');
    const fullPath = path.join(projectsDirectory, `${realSlug}.md`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    return {
        meta: {
            slug: realSlug,
            title: data.title || 'Untitled',
            description: data.description || '',
            date: data.date || '',
            link: data.link,
            techStack: data.techStack,
            coverImage: data.coverImage,
        },
        content,
    };
}

export function getAllProjects() {
    const slugs = getProjectSlugs();
    const projects = slugs
        .map((slug) => getProjectBySlug(slug))
        .sort((a, b) => (new Date(a.meta.date) > new Date(b.meta.date) ? -1 : 1));
    return projects;
}
