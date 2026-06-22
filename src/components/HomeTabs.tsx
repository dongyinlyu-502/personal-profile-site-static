"use client";

import React from "react";
import ReactMarkdown from "react-markdown";
import {
  ArrowLeft,
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Award,
  BookOpen,
  Brain,
  BriefcaseBusiness,
  ChartPie,
  Cpu,
  Edit3,
  Film,
  GraduationCap,
  Heading2,
  ImagePlus,
  Link as LinkIcon,
  List,
  Music2,
  Plus,
  Search,
  ShieldCheck,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import { ContentMap, EditableItem, ExperienceCategory, InterestType, SiteContent, TabId } from "@/lib/site-types";
import bundledSiteContent from "../../data/site-content.json";

interface HomeTabsProps {
  projects?: unknown[];
  posts?: unknown[];
  thoughts?: unknown[];
}

const emptyContent: ContentMap = {
  experience: [],
  projects: [],
  articles: [],
  thoughts: [],
  interests: [],
};

const sessionKey = "site-admin-session";
const contentEvent = "site-content-change";

const fallbackSiteContent = {
  ...(bundledSiteContent as SiteContent),
  content: {
    ...emptyContent,
    ...(bundledSiteContent as SiteContent).content,
    interests: [],
  },
} as SiteContent;

const ui = {
  tabs: {
    experience: "\u7ecf\u5386",
    projects: "\u9879\u76ee",
    articles: "\u6587\u7ae0",
    thoughts: "\u60f3\u6cd5",
    interests: "\u4e2a\u4eba\u5174\u8da3",
  },
  add: {
    experience: "\u6dfb\u52a0\u7ecf\u5386",
    projects: "\u6dfb\u52a0\u9879\u76ee",
    articles: "\u6dfb\u52a0\u6587\u7ae0",
    thoughts: "\u6dfb\u52a0\u60f3\u6cd5",
  },
  categories: {
    work: "\u5de5\u4f5c\u7ecf\u5386",
    education: "\u6559\u80b2\u7ecf\u5386",
    skills: "\u5de5\u4f5c\u6280\u80fd",
    awards: "\u6240\u83b7\u5956\u9879",
    certificates: "\u6240\u83b7\u8bc1\u4e66",
  },
  labels: {
    category: "\u5206\u7c7b",
    date: "\u65f6\u95f4",
    title: "\u6807\u9898",
    subtitle: "\u526f\u6807\u9898 / \u804c\u4f4d / \u5b66\u4f4d",
    summary: "\u6458\u8981",
    content: "\u5185\u5bb9",
    tags: "\u6807\u7b7e",
    body: "\u6b63\u6587",
    richHint: "\u50cf Word \u4e00\u6837\u76f4\u63a5\u7f16\u8f91\u6b63\u6587\uff0c\u56fe\u7247\u4f1a\u63d2\u5165\u5230\u5f53\u524d\u5149\u6807\u4f4d\u7f6e\u3002",
    all: "\u5168\u90e8",
    manage: "\u7ba1\u7406\u6a21\u5f0f",
    back: "\u8fd4\u56de",
    edit: "\u7f16\u8f91",
    delete: "\u5220\u9664",
    close: "\u5173\u95ed",
    cancel: "\u53d6\u6d88",
    save: "\u4fdd\u5b58",
    uploadImage: "\u4e0a\u4f20\u56fe\u7247",
    imageUrl: "\u56fe\u7247\u5730\u5740",
    insertImage: "\u63d2\u5165\u56fe\u7247",
    pasteImageUrl: "\u7c98\u8d34\u56fe\u7247\u5730\u5740",
    addLink: "\u6dfb\u52a0\u94fe\u63a5",
    fontSize: "\u5b57\u53f7",
    color: "\u989c\u8272",
    imageSmall: "\u5c0f\u56fe",
    imageMedium: "\u4e2d\u56fe",
    imageFull: "\u5168\u5bbd",
    alignLeft: "\u5de6\u5bf9\u9f50",
    alignCenter: "\u5c45\u4e2d",
    alignRight: "\u53f3\u5bf9\u9f50",
    interestType: "\u5174\u8da3\u7c7b\u578b",
    matchCover: "\u81ea\u52a8\u5339\u914d",
    coverImage: "\u5c01\u9762\u56fe\u7247",
    optionalNote: "\u8bf4\u660e\uff08\u53ef\u9009\uff09",
    showMore: "\u663e\u793a\u66f4\u591a",
  },
};

const tabs: Array<{ id: TabId; label: string; addLabel: string }> = [
  { id: "experience", label: ui.tabs.experience, addLabel: ui.add.experience },
  { id: "projects", label: ui.tabs.projects, addLabel: ui.add.projects },
];

const interestGroups: Array<{ id: InterestType; label: string; icon: React.ElementType }> = [
  { id: "screen", label: "\u7535\u5f71\u548c\u7535\u89c6", icon: Film },
  { id: "books", label: "\u4e66\u7c4d", icon: BookOpen },
  { id: "music", label: "\u97f3\u4e50", icon: Music2 },
];

const experienceGroups: Array<{ id: ExperienceCategory; label: string }> = [
  { id: "work", label: ui.categories.work },
  { id: "education", label: ui.categories.education },
  { id: "skills", label: ui.categories.skills },
  { id: "awards", label: ui.categories.awards },
  { id: "certificates", label: ui.categories.certificates },
];

const groupStyles: Record<ExperienceCategory, { icon: React.ElementType; tone: string }> = {
  work: {
    icon: BriefcaseBusiness,
    tone: "from-teal-600 to-cyan-500",
  },
  education: {
    icon: GraduationCap,
    tone: "from-indigo-600 to-sky-500",
  },
  skills: {
    icon: Brain,
    tone: "from-violet-600 to-fuchsia-500",
  },
  awards: {
    icon: Award,
    tone: "from-amber-600 to-orange-500",
  },
  certificates: {
    icon: ShieldCheck,
    tone: "from-emerald-600 to-teal-500",
  },
};

function normalizeTags(value: string) {
  return value
    .split(/[,，#\s]+/)
    .map((tag) => tag.trim())
    .filter(Boolean);
}

function tagText(tags?: string[]) {
  return (tags || []).join(" ");
}

function listText(items?: string[]) {
  return (items || []).join("\n");
}

function normalizeList(value: string) {
  return value
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function getTimeRank(dateText: string) {
  const text = dateText || "";
  if (/\u81f3\u4eca|\u73b0\u5728|present|now/i.test(text)) {
    return Number.MAX_SAFE_INTEGER;
  }

  const yearMatches = Array.from(text.matchAll(/(19|20)\d{2}/g)).map((match) => Number(match[0]));
  const monthMatches = Array.from(text.matchAll(/(?:年|\s)(1[0-2]|[1-9])\s*(?:月|\.|-)/g)).map((match) =>
    Number(match[1]),
  );

  if (yearMatches.length === 0) {
    return 0;
  }

  const year = Math.max(...yearMatches);
  const month = monthMatches.length > 0 ? Math.max(...monthMatches) : 12;
  return year * 100 + month;
}

function sortByTimeDesc(items: EditableItem[]) {
  return [...items].sort((a, b) => {
    const timeDiff = getTimeRank(b.date) - getTimeRank(a.date);
    if (timeDiff !== 0) return timeDiff;
    return a.title.localeCompare(b.title, "zh-CN");
  });
}

function sentenceItems(text: string) {
  return text
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function subtitleLabel(item: EditableItem) {
  if (item.category === "awards") return "颁奖机构";
  if (item.category === "certificates") return "颁发机构";
  return "";
}

function timelineTone(category?: ExperienceCategory) {
  if (category === "awards") {
    return {
      dot: "bg-orange-500",
      line: "sm:border-orange-200",
      ring: "ring-orange-50",
    };
  }
  return {
    dot: "bg-stone-950",
    line: "sm:border-stone-200",
    ring: "ring-white",
  };
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function looksLikeHtml(value?: string) {
  return Boolean(value && /<\/?[a-z][\s\S]*>/i.test(value));
}

function markdownToEditorHtml(value: string) {
  const lines = value.split(/\r?\n/);
  let html = "";
  let inList = false;

  const closeList = () => {
    if (inList) {
      html += "</ul>";
      inList = false;
    }
  };

  lines.forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed) {
      closeList();
      return;
    }

    const imageMatch = trimmed.match(/^!\[(.*?)\]\((.*?)\)$/);
    if (imageMatch) {
      closeList();
      html += `<figure><img src="${escapeHtml(imageMatch[2])}" alt="${escapeHtml(imageMatch[1] || "image")}" /></figure>`;
      return;
    }

    if (trimmed.startsWith("## ")) {
      closeList();
      html += `<h2>${escapeHtml(trimmed.slice(3))}</h2>`;
      return;
    }

    if (trimmed.startsWith("# ")) {
      closeList();
      html += `<h1>${escapeHtml(trimmed.slice(2))}</h1>`;
      return;
    }

    if (trimmed.startsWith("- ")) {
      if (!inList) {
        html += "<ul>";
        inList = true;
      }
      html += `<li>${escapeHtml(trimmed.slice(2))}</li>`;
      return;
    }

    closeList();
    html += `<p>${escapeHtml(trimmed)}</p>`;
  });

  closeList();
  return html || "<p></p>";
}

function itemTemplate(tab: TabId): EditableItem {
  const templates: Record<TabId, EditableItem> = {
    experience: {
      id: `experience-${Date.now()}`,
      category: "work",
      date: "\u65f6\u95f4\u5f85\u8865\u5145",
      title: "\u65b0\u7684\u7ecf\u5386",
      subtitle: "\u804c\u4f4d / \u673a\u6784 / \u5b66\u4f4d",
      body: "\u5199\u4e0b\u8fd9\u6bb5\u7ecf\u5386\u7684\u804c\u8d23\u3001\u7ed3\u679c\u6216\u5173\u952e\u6536\u83b7\u3002",
      tags: [],
    },
    projects: {
      id: `projects-${Date.now()}`,
      date: "\u65f6\u95f4\u5f85\u8865\u5145",
      title: "\u65b0\u7684\u9879\u76ee",
      subtitle: "",
      body: "\u5199\u4e0b\u9879\u76ee\u6458\u8981\u3002",
      content: `<h2>${"\u9879\u76ee\u80cc\u666f"}</h2><p></p><h2>${"\u6211\u505a\u4e86\u4ec0\u4e48"}</h2><p></p><h2>${"\u7ed3\u679c"}</h2><p></p>`,
      tags: ["\u9879\u76ee"],
    },
    articles: {
      id: `articles-${Date.now()}`,
      date: "\u65f6\u95f4\u5f85\u8865\u5145",
      title: "\u65b0\u7684\u6587\u7ae0",
      subtitle: "",
      body: "\u5199\u4e0b\u6587\u7ae0\u6458\u8981\u3002",
      content: `<h2>${"\u6807\u9898"}</h2><p>${"\u5728\u8fd9\u91cc\u7f16\u8f91\u6587\u7ae0\u6b63\u6587\u3002"}</p>`,
      tags: ["\u6587\u7ae0"],
    },
    thoughts: {
      id: `thoughts-${Date.now()}`,
      date: "\u65f6\u95f4\u5f85\u8865\u5145",
      title: "\u65b0\u7684\u60f3\u6cd5",
      subtitle: "",
      body: "\u5199\u4e0b\u60f3\u6cd5\u6458\u8981\u3002",
      content: `<p>${"\u5199\u4e0b\u9636\u6bb5\u6027\u89c2\u5bdf\u3001\u5224\u65ad\u6216\u590d\u76d8\u3002"}</p>`,
      tags: ["\u60f3\u6cd5"],
    },
    interests: {
      id: `interests-${Date.now()}`,
      interestType: "screen",
      date: "",
      title: "\u65b0\u7684\u5174\u8da3",
      subtitle: "",
      body: "",
      image: "",
      tags: ["\u4e2a\u4eba\u5174\u8da3"],
    },
  };

  return templates[tab];
}

function Tags({ tags }: { tags?: string[] }) {
  if (!tags || tags.length === 0) return null;

  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {tags.map((tag, index) => (
        <span key={`${tag}-${index}`} className="inline-flex items-center gap-1 rounded-md bg-stone-100 px-2 py-1 text-xs font-semibold text-stone-500">
          <Tag className="h-3 w-3" />
          #{tag}
        </span>
      ))}
    </div>
  );
}

function RichTextEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const editorRef = React.useRef<HTMLDivElement | null>(null);
  const savedRangeRef = React.useRef<Range | null>(null);
  const [imageUrl, setImageUrl] = React.useState("");
  const [selectedImage, setSelectedImage] = React.useState<HTMLImageElement | null>(null);

  React.useEffect(() => {
    if (!editorRef.current) return;
    const nextHtml = looksLikeHtml(value) ? value : markdownToEditorHtml(value || "");
    if (editorRef.current.innerHTML !== nextHtml) {
      editorRef.current.innerHTML = nextHtml;
    }
  }, [value]);

  const sync = () => {
    onChange(editorRef.current?.innerHTML || "");
  };

  const saveSelection = () => {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0 || !editorRef.current) return;
    const range = selection.getRangeAt(0);
    if (editorRef.current.contains(range.commonAncestorContainer)) {
      savedRangeRef.current = range.cloneRange();
    }
  };

  const restoreSelection = () => {
    const selection = window.getSelection();
    if (!selection || !savedRangeRef.current) return;
    selection.removeAllRanges();
    selection.addRange(savedRangeRef.current);
  };

  const focusEditor = () => {
    editorRef.current?.focus();
  };

  const command = (name: string, commandValue?: string) => {
    focusEditor();
    restoreSelection();
    document.execCommand(name, false, commandValue);
    saveSelection();
    sync();
  };

  const insertHtmlAtSelection = (html: string) => {
    focusEditor();
    restoreSelection();
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return;

    const range = selection.getRangeAt(0);
    range.deleteContents();

    const container = document.createElement("div");
    container.innerHTML = html;
    const fragment = document.createDocumentFragment();
    let lastNode: ChildNode | null = null;
    while (container.firstChild) {
      lastNode = fragment.appendChild(container.firstChild);
    }

    range.insertNode(fragment);
    if (lastNode) {
      const nextRange = document.createRange();
      nextRange.setStartAfter(lastNode);
      nextRange.collapse(true);
      selection.removeAllRanges();
      selection.addRange(nextRange);
      savedRangeRef.current = nextRange.cloneRange();
    }

    sync();
  };

  const insertImage = (src: string) => {
    const trimmed = src.trim();
    if (!trimmed) return;
    insertHtmlAtSelection(
      `<figure style="margin:16px 0;text-align:center;"><img src="${escapeHtml(trimmed)}" alt="image" style="width:62%;max-width:100%;height:auto;border-radius:6px;display:inline-block;object-fit:contain;" /></figure><p><br /></p>`,
    );
    setImageUrl("");
  };

  const insertUploadedImage = async (file?: File) => {
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("/api/upload", {
      method: "POST",
      headers: { "x-admin-session": localStorage.getItem(sessionKey) || "" },
      body: formData,
    });
    const result = (await response.json()) as { url?: string };

    if (result.url) {
      insertImage(result.url);
    }
  };

  const createLink = () => {
    const href = window.prompt(ui.labels.imageUrl.replace("\u56fe\u7247", "\u94fe\u63a5"));
    if (href) {
      command("createLink", href);
    }
  };

  const updateSelectedImage = (width: string, align?: "left" | "center" | "right") => {
    if (!selectedImage) return;
    let figure = selectedImage.closest("figure") as HTMLElement | null;
    if (!figure && selectedImage.parentElement) {
      figure = document.createElement("figure");
      figure.style.margin = "16px 0";
      figure.style.textAlign = "center";
      selectedImage.parentElement.insertBefore(figure, selectedImage);
      figure.appendChild(selectedImage);
    }

    selectedImage.style.width = width;
    selectedImage.style.maxWidth = "100%";
    selectedImage.style.height = "auto";
    selectedImage.style.borderRadius = "6px";
    selectedImage.style.display = "inline-block";
    selectedImage.style.objectFit = "contain";

    if (figure) {
      figure.style.textAlign = align || figure.style.textAlign || "center";
    }
    sync();
  };

  const alignContent = (align: "left" | "center" | "right") => {
    if (selectedImage) {
      updateSelectedImage(selectedImage.style.width || "100%", align);
      return;
    }
    const commandName = align === "left" ? "justifyLeft" : align === "center" ? "justifyCenter" : "justifyRight";
    command(commandName);
  };

  return (
    <div className="mt-2 rounded-md border border-stone-300 bg-white">
      <div className="flex flex-wrap items-center gap-2 border-b border-stone-200 p-2">
        <button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => command("bold")} className="rounded-md p-2 text-stone-600 hover:bg-stone-100" aria-label="bold">
          <Bold className="h-4 w-4" />
        </button>
        <button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => command("formatBlock", "h2")} className="rounded-md p-2 text-stone-600 hover:bg-stone-100" aria-label="heading">
          <Heading2 className="h-4 w-4" />
        </button>
        <button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => command("insertUnorderedList")} className="rounded-md p-2 text-stone-600 hover:bg-stone-100" aria-label="list">
          <List className="h-4 w-4" />
        </button>
        <button type="button" onMouseDown={(event) => event.preventDefault()} onClick={createLink} className="rounded-md p-2 text-stone-600 hover:bg-stone-100" aria-label={ui.labels.addLink}>
          <LinkIcon className="h-4 w-4" />
        </button>
        <select
          aria-label={ui.labels.fontSize}
          className="rounded-md border border-stone-300 bg-white px-2 py-1.5 text-xs font-semibold text-stone-600"
          defaultValue=""
          onMouseDown={() => saveSelection()}
          onChange={(event) => {
            if (event.target.value) command("fontSize", event.target.value);
            event.target.value = "";
          }}
        >
          <option value="">{ui.labels.fontSize}</option>
          <option value="2">14</option>
          <option value="3">16</option>
          <option value="4">18</option>
          <option value="5">24</option>
        </select>
        <label className="inline-flex items-center gap-2 rounded-md border border-stone-300 bg-white px-2 py-1.5 text-xs font-semibold text-stone-600">
          {ui.labels.color}
          <input
            type="color"
            className="h-5 w-7 cursor-pointer border-0 bg-transparent p-0"
            onMouseDown={() => saveSelection()}
            onChange={(event) => command("foreColor", event.target.value)}
          />
        </label>
        <button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => alignContent("left")} className="rounded-md p-2 text-stone-600 hover:bg-stone-100" aria-label={ui.labels.alignLeft}>
          <AlignLeft className="h-4 w-4" />
        </button>
        <button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => alignContent("center")} className="rounded-md p-2 text-stone-600 hover:bg-stone-100" aria-label={ui.labels.alignCenter}>
          <AlignCenter className="h-4 w-4" />
        </button>
        <button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => alignContent("right")} className="rounded-md p-2 text-stone-600 hover:bg-stone-100" aria-label={ui.labels.alignRight}>
          <AlignRight className="h-4 w-4" />
        </button>
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-700 hover:border-stone-950 hover:text-stone-950">
          <ImagePlus className="h-4 w-4" />
          {ui.labels.uploadImage}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(event) => {
              insertUploadedImage(event.target.files?.[0]);
              event.target.value = "";
            }}
          />
        </label>
        <div className="ml-auto flex min-w-[220px] flex-1 gap-2">
          <input
            value={imageUrl}
            onChange={(event) => setImageUrl(event.target.value)}
            placeholder={ui.labels.pasteImageUrl}
            className="min-w-0 flex-1 rounded-md border border-stone-300 bg-white px-3 py-2 text-sm font-normal text-stone-900 outline-none transition focus:border-stone-950"
          />
          <button
            type="button"
            onClick={() => insertImage(imageUrl)}
            className="inline-flex shrink-0 items-center gap-2 rounded-md bg-stone-950 px-3 py-2 text-sm font-semibold text-white"
          >
            <ImagePlus className="h-4 w-4" />
            {ui.labels.insertImage}
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => updateSelectedImage("34%")} className="rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-stone-600 hover:border-stone-950">
            {ui.labels.imageSmall}
          </button>
          <button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => updateSelectedImage("62%")} className="rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-stone-600 hover:border-stone-950">
            {ui.labels.imageMedium}
          </button>
          <button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => updateSelectedImage("100%")} className="rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-stone-600 hover:border-stone-950">
            {ui.labels.imageFull}
          </button>
        </div>
      </div>

      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onInput={sync}
        onBlur={sync}
        onFocus={saveSelection}
        onKeyUp={saveSelection}
        onMouseUp={saveSelection}
        onClick={(event) => {
          const target = event.target;
          const image =
            target instanceof HTMLImageElement
              ? target
              : target instanceof Element
                ? target.closest("figure")?.querySelector("img")
                : null;
          setSelectedImage(image instanceof HTMLImageElement ? image : null);
          saveSelection();
        }}
        className="prose prose-stone min-h-72 max-w-none p-4 text-sm leading-7 outline-none prose-headings:font-semibold prose-img:max-h-[520px] prose-img:max-w-full prose-img:rounded-md"
      />
    </div>
  );
}

function DetailContent({ content }: { content: string }) {
  if (looksLikeHtml(content)) {
    return (
      <div
        className="prose prose-stone mt-7 max-w-none prose-headings:font-semibold prose-a:text-teal-700 prose-img:max-h-[520px] prose-img:max-w-full prose-img:rounded-md"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    );
  }

  return (
    <div className="prose prose-stone mt-7 max-w-none prose-headings:font-semibold prose-a:text-teal-700 prose-img:max-h-[520px] prose-img:max-w-full prose-img:rounded-md">
      <ReactMarkdown>{content}</ReactMarkdown>
    </div>
  );
}

function EntryModal({
  title,
  activeTab,
  draft,
  setDraft,
  onClose,
  onSave,
}: {
  title: string;
  activeTab: TabId;
  draft: EditableItem;
  setDraft: (draft: EditableItem) => void;
  onClose: () => void;
  onSave: () => void;
}) {
  const inputClass =
    "mt-2 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 outline-none transition focus:border-stone-950";
  const hasDetail = activeTab !== "experience";
  const isSkill = activeTab === "experience" && draft.category === "skills";
  const isEducation = activeTab === "experience" && draft.category === "education";
  const isInterest = activeTab === "interests";
  const [isMatching, setIsMatching] = React.useState(false);

  const uploadInterestImage = async (file?: File) => {
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("/api/upload", {
      method: "POST",
      headers: { "x-admin-session": localStorage.getItem(sessionKey) || "" },
      body: formData,
    });
    const result = (await response.json()) as { url?: string };

    if (result.url) {
      setDraft({ ...draft, image: result.url });
    }
  };

  const matchInterest = async () => {
    if (!draft.title.trim()) return;
    setIsMatching(true);
    try {
      const params = new URLSearchParams({
        q: draft.title,
        type: draft.interestType || "screen",
      });
      const response = await fetch(`/api/interest-search?${params.toString()}`);
      const result = (await response.json()) as { title?: string; subtitle?: string; image?: string };
      setDraft({
        ...draft,
        title: result.title || draft.title,
        subtitle: result.subtitle || draft.subtitle,
        image: result.image || draft.image,
      });
    } finally {
      setIsMatching(false);
    }
  };

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSave();
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-stone-950/35 px-4">
      <form
        onSubmit={submit}
        className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-lg bg-white p-6 shadow-xl"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-semibold text-stone-950">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-2 text-stone-500 hover:bg-stone-100"
            aria-label={ui.labels.close}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 grid gap-4">
          {activeTab === "experience" ? (
            <label className="block text-sm font-semibold text-stone-700">
              {ui.labels.category}
              <select
                value={draft.category || "work"}
                onChange={(event) => setDraft({ ...draft, category: event.target.value as ExperienceCategory })}
                className={inputClass}
              >
                {experienceGroups.map((group) => (
                  <option key={group.id} value={group.id}>
                    {group.label}
                  </option>
                ))}
              </select>
            </label>
          ) : null}

          {isInterest ? (
            <label className="block text-sm font-semibold text-stone-700">
              {ui.labels.interestType}
              <select
                value={draft.interestType || "screen"}
                onChange={(event) => setDraft({ ...draft, interestType: event.target.value as InterestType })}
                className={inputClass}
              >
                {interestGroups.map((group) => (
                  <option key={group.id} value={group.id}>
                    {group.label}
                  </option>
                ))}
              </select>
            </label>
          ) : null}

          {isSkill || isInterest ? null : (
            <label className="block text-sm font-semibold text-stone-700">
              {ui.labels.date}
              <input
                value={draft.date}
                onChange={(event) => setDraft({ ...draft, date: event.target.value })}
                className={inputClass}
              />
            </label>
          )}
          <label className="block text-sm font-semibold text-stone-700">
            {ui.labels.title}
            <div className={isInterest ? "mt-2 flex gap-2" : ""}>
              <input
                value={draft.title}
                onChange={(event) => setDraft({ ...draft, title: event.target.value })}
                className={isInterest ? inputClass.replace("mt-2 ", "") : inputClass}
              />
              {isInterest ? (
                <button
                  type="button"
                  onClick={matchInterest}
                  className="inline-flex shrink-0 items-center gap-2 rounded-md border border-stone-300 bg-white px-3 py-2 text-sm font-semibold text-stone-700 hover:border-stone-950 hover:text-stone-950"
                >
                  <Search className="h-4 w-4" />
                  {isMatching ? "\u5339\u914d\u4e2d" : ui.labels.matchCover}
                </button>
              ) : null}
            </div>
          </label>
          <label className="block text-sm font-semibold text-stone-700">
            {isInterest ? "\u5339\u914d\u4fe1\u606f\uff08\u53ef\u9009\uff09" : ui.labels.subtitle}
            <input
              value={draft.subtitle || ""}
              onChange={(event) => setDraft({ ...draft, subtitle: event.target.value })}
              className={inputClass}
            />
          </label>
          {isInterest ? (
            <label className="block text-sm font-semibold text-stone-700">
              {ui.labels.coverImage}
              <div className="mt-2 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
                <input
                  value={draft.image || ""}
                  onChange={(event) => setDraft({ ...draft, image: event.target.value })}
                  placeholder="可自动匹配，也可以粘贴图片地址或上传本地封面"
                  className={inputClass.replace("mt-2 ", "")}
                />
                <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-md border border-stone-300 bg-white px-3 py-2 text-sm font-semibold text-stone-700 hover:border-stone-950 hover:text-stone-950">
                  <ImagePlus className="h-4 w-4" />
                  {ui.labels.uploadImage}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(event) => {
                      uploadInterestImage(event.target.files?.[0]);
                      event.target.value = "";
                    }}
                  />
                </label>
              </div>
              {draft.image ? (
                <div className="mt-3 flex items-start gap-3 rounded-md border border-stone-200 bg-stone-50 p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={draft.image} alt={draft.title || "封面预览"} className="h-24 w-16 rounded object-cover" />
                  <p className="text-xs font-normal leading-5 text-stone-500">
                    自动匹配的图片可能来自外部站点；如果海报不准或加载不稳定，建议上传本地封面。
                  </p>
                </div>
              ) : null}
            </label>
          ) : null}
          <label className="block text-sm font-semibold text-stone-700">
            {isInterest ? ui.labels.optionalNote : hasDetail ? ui.labels.summary : ui.labels.content}
            <textarea
              value={draft.body}
              onChange={(event) => setDraft({ ...draft, body: event.target.value })}
              className={`${inputClass} min-h-24 resize-y whitespace-pre-wrap leading-7`}
            />
          </label>
          {isEducation ? (
            <div className="grid gap-4 rounded-lg border border-stone-200 bg-stone-50/70 p-4">
              <label className="block text-sm font-semibold text-stone-700">
                成绩 / GPA
                <input
                  value={draft.score || ""}
                  onChange={(event) => setDraft({ ...draft, score: event.target.value })}
                  className={inputClass}
                />
              </label>
              <label className="block text-sm font-semibold text-stone-700">
                专业排名
                <input
                  value={draft.rank || ""}
                  onChange={(event) => setDraft({ ...draft, rank: event.target.value })}
                  className={inputClass}
                />
              </label>
              <label className="block text-sm font-semibold text-stone-700">
                在校任职（一行一个）
                <textarea
                  value={listText(draft.roles)}
                  onChange={(event) => setDraft({ ...draft, roles: normalizeList(event.target.value) })}
                  className={`${inputClass} min-h-24 resize-y whitespace-pre-wrap leading-7`}
                />
              </label>
              <label className="block text-sm font-semibold text-stone-700">
                核心荣誉（一行一个）
                <textarea
                  value={listText(draft.honors)}
                  onChange={(event) => setDraft({ ...draft, honors: normalizeList(event.target.value) })}
                  className={`${inputClass} min-h-28 resize-y whitespace-pre-wrap leading-7`}
                />
              </label>
              <label className="block text-sm font-semibold text-stone-700">
                专业课程（一行一个）
                <textarea
                  value={listText(draft.courses)}
                  onChange={(event) => setDraft({ ...draft, courses: normalizeList(event.target.value) })}
                  className={`${inputClass} min-h-24 resize-y whitespace-pre-wrap leading-7`}
                />
              </label>
            </div>
          ) : null}
          <label className="block text-sm font-semibold text-stone-700">
            {ui.labels.tags}
            <input
              value={tagText(draft.tags)}
              onChange={(event) => setDraft({ ...draft, tags: normalizeTags(event.target.value) })}
              placeholder="#\u91d1\u878d #\u98ce\u9669\u76d1\u63a7 #\u9879\u76ee\u534f\u8c03"
              className={inputClass}
            />
          </label>
          {hasDetail && !isInterest ? (
            <div className="block text-sm font-semibold text-stone-700">
              <div className="flex items-center justify-between gap-4">
                <span>{ui.labels.body}</span>
                <span className="text-xs font-normal text-stone-500">{ui.labels.richHint}</span>
              </div>
              <RichTextEditor
                value={draft.content || ""}
                onChange={(nextContent) => setDraft({ ...draft, content: nextContent })}
              />
            </div>
          ) : null}
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-700"
          >
            {ui.labels.cancel}
          </button>
          <button type="submit" className="rounded-md bg-stone-950 px-4 py-2 text-sm font-semibold text-white">
            {ui.labels.save}
          </button>
        </div>
      </form>
    </div>
  );
}

export default function HomeTabs(_props: HomeTabsProps) {
  const [activeTab, setActiveTab] = React.useState<TabId>("experience");
  const isAdmin = false;
  const siteContent = fallbackSiteContent;
  const content = siteContent?.content || emptyContent;
  const [editing, setEditing] = React.useState<{ index: number | null; draft: EditableItem } | null>(null);
  const [detail, setDetail] = React.useState<{ tab: TabId; item: EditableItem } | null>(null);
  const [activeTag, setActiveTag] = React.useState("");
  const [interestView, setInterestView] = React.useState<InterestType | null>(null);
  const [openInterestId, setOpenInterestId] = React.useState<string | null>(null);

  React.useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash === "projects" || hash === "experience") {
        setActiveTab(hash);
        setDetail(null);
        setInterestView(null);
        setOpenInterestId(null);
      } else if (hash === "articles" || hash === "thoughts" || hash === "interests") {
        setActiveTab("experience");
        setDetail(null);
        setInterestView(null);
        setOpenInterestId(null);
        history.replaceState(null, "", "#experience");
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, []);

  const liveTabs = tabs.map((tab) => ({ ...tab, count: content[tab.id]?.length || 0 }));
  const currentTab = tabs.find((tab) => tab.id === activeTab) || tabs[0];
  const tagOptions = Array.from(new Set(content[activeTab].flatMap((item) => item.tags || [])));
  const visibleItems = sortByTimeDesc(activeTag
    ? content[activeTab].filter((item) => item.tags?.includes(activeTag))
    : content[activeTab]);

  const selectTab = (id: TabId) => {
    setActiveTab(id);
    setDetail(null);
    setActiveTag("");
    setInterestView(null);
    setOpenInterestId(null);
    if (window.location.hash !== `#${id}`) {
      window.location.hash = id;
    }
  };

  const persist = async (_nextContent: ContentMap) => {
    // Static build: content is bundled in data/site-content.json.
  };

  const openAdd = () => {
    setEditing({ index: null, draft: itemTemplate(activeTab) });
  };

  const openEdit = (index: number, item: EditableItem) => {
    setEditing({ index, draft: { ...item, content: item.content || item.body } });
  };

  const saveEntry = async () => {
    if (!editing) return;

    const nextItems =
      editing.index === null
        ? [...content[activeTab], editing.draft]
        : content[activeTab].map((item, index) => (index === editing.index ? editing.draft : item));

    await persist({ ...content, [activeTab]: nextItems });
    if (detail?.item.id === editing.draft.id) {
      setDetail({ tab: activeTab, item: editing.draft });
    }
    setEditing(null);
  };

  const removeItem = async (index: number) => {
    const removing = content[activeTab][index];
    await persist({
      ...content,
      [activeTab]: content[activeTab].filter((_, itemIndex) => itemIndex !== index),
    });
    if (detail?.item.id === removing.id) {
      setDetail(null);
    }
  };

  const renderItem = (item: EditableItem, index: number, canOpen: boolean) => {
    const tone = timelineTone(item.category);
    const row = (
      <article className="grid gap-4 border-b border-stone-200/80 py-5 transition hover:bg-white/60 sm:grid-cols-[178px_1fr] sm:px-3">
        <div className="sm:pt-1">
          <span className="inline-flex rounded-md border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold tracking-wide text-stone-500 shadow-sm">
            {item.date}
          </span>
        </div>
        <div className={`relative sm:border-l sm:pl-6 ${tone.line}`}>
          <span className={`absolute -left-[5px] top-2 hidden h-2.5 w-2.5 rounded-full ring-4 sm:block ${tone.dot} ${tone.ring}`} />
          <div className="flex items-start gap-3">
            <button
              type="button"
              onClick={() => (canOpen ? setDetail({ tab: activeTab, item }) : undefined)}
              className={`min-w-0 flex-1 text-left ${canOpen ? "cursor-pointer" : "cursor-default"}`}
            >
              <h3 className="font-display text-lg font-semibold leading-snug tracking-tight text-stone-950">{item.title}</h3>
              {item.subtitle ? (
                <p className="mt-2 flex max-w-3xl flex-wrap items-center gap-2 whitespace-pre-line text-sm font-semibold leading-6 text-stone-700">
                  {subtitleLabel(item) ? (
                    <span className="rounded-md border border-stone-200 bg-stone-100 px-2 py-0.5 text-xs font-semibold text-stone-600">
                      {subtitleLabel(item)}
                    </span>
                  ) : null}
                  <span>{item.subtitle}</span>
                </p>
              ) : null}
              <p className="mt-2 max-w-3xl whitespace-pre-line text-sm leading-7 text-stone-600">{item.body}</p>
              <Tags tags={item.tags} />
            </button>
            {isAdmin ? (
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(index, item)}
                  className="rounded-md border border-stone-200 bg-white p-2 text-stone-500 hover:text-stone-950"
                  aria-label={ui.labels.edit}
                >
                  <Edit3 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => removeItem(index)}
                  className="rounded-md border border-stone-200 bg-white p-2 text-stone-500 hover:text-red-600"
                  aria-label={ui.labels.delete}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </article>
    );

    return <div key={item.id}>{row}</div>;
  };

  const renderWorkItem = (item: EditableItem) => {
    const itemIndex = content[activeTab].findIndex((entry) => entry.id === item.id);
    const bodyItems = sentenceItems(item.body);

    return (
      <article
        key={item.id}
        className="grid gap-4 border-b border-slate-200 py-5 sm:grid-cols-[150px_minmax(0,1fr)]"
      >
        <div className="sm:pt-1">
          <span className="inline-flex rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-600 shadow-sm">
            {item.date}
          </span>
        </div>
        <div className="relative rounded-lg border border-slate-200 bg-[linear-gradient(135deg,#f8fafc_0%,#ffffff_48%,#f6f7f8_100%)] p-5 shadow-sm transition hover:border-slate-300 hover:shadow-md">
          <span className="absolute -left-[7px] top-8 hidden h-3 w-3 rounded-full bg-teal-600 ring-4 ring-white sm:block" />
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h3 className="font-display text-xl font-semibold tracking-tight text-slate-950">{item.title}</h3>
              {item.subtitle ? (
                <p className="mt-1 whitespace-pre-line text-sm font-semibold leading-6 text-slate-600">{item.subtitle}</p>
              ) : null}
            </div>
            {isAdmin ? (
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(itemIndex, item)}
                  className="rounded-md border border-stone-200 bg-white p-2 text-stone-500 hover:text-stone-950"
                  aria-label={ui.labels.edit}
                >
                  <Edit3 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => removeItem(itemIndex)}
                  className="rounded-md border border-stone-200 bg-white p-2 text-stone-500 hover:text-red-600"
                  aria-label={ui.labels.delete}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ) : null}
          </div>
          <div className="mt-3 ml-4 max-w-4xl space-y-1.5 text-sm leading-7 text-slate-700">
            {bodyItems.length > 1 ? (
              bodyItems.map((bodyItem, bodyIndex) => (
                <p key={`${bodyItem}-${bodyIndex}`} className="flex gap-2">
                  <span className="mt-[0.85em] h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                  <span>{bodyItem}</span>
                </p>
              ))
            ) : (
              <p className="flex gap-2">
                <span className="mt-[0.85em] h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                <span>{item.body}</span>
              </p>
            )}
          </div>
          <Tags tags={item.tags} />
        </div>
      </article>
    );
  };

  const renderSkillItem = (item: EditableItem, index: number) => {
    const skillIcons = [BriefcaseBusiness, ChartPie, Cpu];
    const SkillIcon = skillIcons[index % skillIcons.length];
    const accents = [
      {
        wrap: "border-violet-100 bg-[linear-gradient(135deg,#fdfaff_0%,#ffffff_56%,#fafafa_100%)]",
        icon: "bg-violet-50 text-violet-700",
        line: "bg-violet-400",
      },
      {
        wrap: "border-sky-100 bg-[linear-gradient(135deg,#f8fcff_0%,#ffffff_56%,#fafafa_100%)]",
        icon: "bg-sky-50 text-sky-700",
        line: "bg-sky-400",
      },
      {
        wrap: "border-emerald-100 bg-[linear-gradient(135deg,#f8fffb_0%,#ffffff_56%,#fafafa_100%)]",
        icon: "bg-emerald-50 text-emerald-700",
        line: "bg-emerald-400",
      },
    ];
    const accent = accents[index % accents.length];

    return (
      <article
        key={item.id}
        className={`group relative overflow-hidden rounded-lg border p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${accent.wrap}`}
      >
        <span className={`absolute inset-x-0 top-0 h-1 ${accent.line}`} />
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${accent.icon}`}>
                <SkillIcon className="h-5 w-5" />
              </span>
              <h3 className="font-display text-lg font-semibold tracking-tight text-stone-950">{item.title}</h3>
            </div>
            {item.subtitle ? (
              <p className="mt-3 whitespace-pre-line text-sm font-semibold leading-6 text-stone-600">{item.subtitle}</p>
            ) : null}
          </div>
          {isAdmin ? (
            <div>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={() => openEdit(content[activeTab].findIndex((entry) => entry.id === item.id), item)}
                className="rounded-md border border-stone-200 bg-white p-2 text-stone-500 hover:text-stone-950"
                aria-label={ui.labels.edit}
              >
                <Edit3 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => removeItem(content[activeTab].findIndex((entry) => entry.id === item.id))}
                className="rounded-md border border-stone-200 bg-white p-2 text-stone-500 hover:text-red-600"
                aria-label={ui.labels.delete}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            </div>
          ) : null}
        </div>
        <p className="mt-4 whitespace-pre-line text-sm leading-7 text-stone-700">{item.body}</p>
        <div className="mt-4">
          <Tags tags={item.tags} />
        </div>
      </article>
    );
  };

  const renderInterestCard = (item: EditableItem) => {
    const itemIndex = content.interests.findIndex((entry) => entry.id === item.id);
    const rating = item.subtitle?.match(/([\d.]+)\s*分/)?.[1];
    const intro = item.subtitle?.replace(/^[\d.]+\s*分\s*\/\s*/, "").trim();
    const shortNote = item.body?.trim() || "还没有补充短评。";
    const isOpen = openInterestId === item.id;

    return (
      <article
        key={item.id}
        className={`group relative rounded-lg border border-stone-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-md ${
          isOpen ? "z-30" : "z-0"
        }`}
      >
        <button
          type="button"
          onClick={() => setOpenInterestId(isOpen ? null : item.id)}
          className="block w-full overflow-hidden rounded-t-lg text-left"
          aria-expanded={isOpen}
        >
          <div className="aspect-[3/4] bg-stone-100">
          {item.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
          ) : (
            <div className="grid h-full place-items-center px-4 text-center text-sm font-semibold text-stone-400">
              {item.title}
            </div>
          )}
          </div>
        </button>
        <div className="p-3">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="line-clamp-2 text-sm font-semibold leading-5 text-stone-950">{item.title}</h3>
              {item.subtitle ? <p className="mt-1 line-clamp-1 text-xs text-stone-500">{item.subtitle}</p> : null}
            </div>
            {isAdmin ? (
              <div className="flex shrink-0 gap-1 opacity-0 transition group-hover:opacity-100">
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    openEdit(itemIndex, item);
                  }}
                  className="rounded-md border border-stone-200 bg-white p-1.5 text-stone-500 hover:text-stone-950"
                  aria-label={ui.labels.edit}
                >
                  <Edit3 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    removeItem(itemIndex);
                  }}
                  className="rounded-md border border-stone-200 bg-white p-1.5 text-stone-500 hover:text-red-600"
                  aria-label={ui.labels.delete}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : null}
          </div>
        </div>
        <div
          className={`absolute left-1/2 top-4 z-40 w-80 -translate-x-1/2 overflow-hidden rounded-xl border border-stone-200 bg-white text-left shadow-2xl shadow-stone-950/20 ring-1 ring-black/5 transition duration-200 ${
            isOpen ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
          }`}
        >
          <button
            type="button"
            onClick={() => setOpenInterestId(null)}
            className="absolute right-3 top-3 z-10 rounded-full bg-white/85 p-1.5 text-stone-400 shadow-sm backdrop-blur hover:bg-white hover:text-stone-800"
            aria-label={ui.labels.close}
          >
            <X className="h-4 w-4" />
          </button>
          <div className="relative bg-[linear-gradient(135deg,#f8fafc_0%,#ffffff_52%,#f5f5f4_100%)] p-4">
            <div className="flex gap-3 pr-7">
              <div className="h-24 w-16 shrink-0 overflow-hidden rounded-md bg-stone-100 shadow-sm">
                {item.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                ) : (
                  <div className="grid h-full place-items-center px-1 text-center text-[10px] font-semibold text-stone-400">
                    {item.title}
                  </div>
                )}
              </div>
              <div className="min-w-0">
                <h3 className="font-display line-clamp-2 text-lg font-semibold leading-snug text-stone-950">{item.title}</h3>
                {intro ? <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-stone-500">{intro}</p> : null}
              </div>
            </div>
            {rating ? (
              <div className="absolute bottom-4 right-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-right shadow-sm">
                <p className="text-[10px] font-semibold text-amber-700">豆瓣评分</p>
                <p className="text-lg font-semibold leading-5 text-amber-900">{rating}</p>
              </div>
            ) : null}
          </div>
          <div className="border-t border-stone-100 p-4">
            <p className="text-xs font-semibold text-stone-500">短评</p>
            <p className="mt-2 line-clamp-5 whitespace-pre-line text-sm leading-7 text-stone-700">{shortNote}</p>
            {item.tags?.length ? (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {item.tags.slice(0, 4).map((tag, index) => (
                  <span key={`${tag}-${index}`} className="rounded-full bg-stone-100 px-2 py-0.5 text-[11px] font-semibold text-stone-500">
                    #{tag}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </article>
    );
  };

  const renderInterestSection = (group: (typeof interestGroups)[number]) => {
    const items = content.interests.filter((item) => (item.interestType || "screen") === group.id);
    const filteredItems = interestView === group.id && activeTag ? items.filter((item) => item.tags?.includes(activeTag)) : items;
    const visible = interestView === group.id ? filteredItems : items.slice(0, 10);
    const GroupIcon = group.icon;

    return (
      <section key={group.id} className="border-b border-stone-200 py-7">
        <div className="mb-5 flex items-center justify-between gap-4 px-3">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-stone-950 text-white">
              <GroupIcon className="h-5 w-5" />
            </span>
            <h2 className="font-display text-xl font-semibold tracking-tight text-stone-950">{group.label}</h2>
          </div>
          {!interestView && items.length > 10 ? (
            <button
              type="button"
              onClick={() => {
                setActiveTag("");
                setOpenInterestId(null);
                setInterestView(group.id);
              }}
              className="text-sm font-semibold text-teal-700 hover:text-teal-900"
            >
              {ui.labels.showMore}
            </button>
          ) : null}
        </div>
        {visible.length > 0 ? (
          <div className="grid gap-4 px-3 sm:grid-cols-3 md:grid-cols-5">
            {visible.map((item) => renderInterestCard(item))}
          </div>
        ) : (
          <p className="px-3 text-sm text-stone-500">登录后可以添加{group.label}。</p>
        )}
      </section>
    );
  };

  const renderInterestDetail = (item: EditableItem) => {
    const group = interestGroups.find((entry) => entry.id === (item.interestType || "screen"));
    const GroupIcon = group?.icon || Film;

    return (
      <article className="border-b border-stone-200 px-3 py-7">
        <button
          type="button"
          onClick={() => setDetail(null)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-stone-500 hover:text-stone-950"
        >
          <ArrowLeft className="h-4 w-4" />
          {ui.labels.back}
        </button>
        <div className="mt-6 grid gap-6 md:grid-cols-[220px_minmax(0,1fr)]">
          <div className="overflow-hidden rounded-lg border border-stone-200 bg-stone-100 shadow-sm">
            {item.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={item.image} alt={item.title} className="aspect-[3/4] w-full object-cover" />
            ) : (
              <div className="grid aspect-[3/4] place-items-center px-5 text-center text-base font-semibold text-stone-400">
                {item.title}
              </div>
            )}
          </div>
          <div className="min-w-0">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-600">
                  <GroupIcon className="h-4 w-4" />
                  {group?.label || ui.tabs.interests}
                </div>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-stone-950">{item.title}</h2>
                {item.subtitle ? (
                  <p className="mt-3 whitespace-pre-line text-sm font-medium leading-7 text-stone-600">{item.subtitle}</p>
                ) : null}
                <Tags tags={item.tags} />
              </div>
              {isAdmin ? (
                <button
                  type="button"
                  onClick={() => openEdit(content.interests.findIndex((entry) => entry.id === item.id), item)}
                  className="inline-flex shrink-0 items-center gap-2 rounded-md border border-stone-300 bg-white px-3 py-2 text-sm font-semibold text-stone-700 hover:border-stone-950 hover:text-stone-950"
                >
                  <Edit3 className="h-4 w-4" />
                  {ui.labels.edit}
                </button>
              ) : null}
            </div>
            <div className="mt-7 rounded-lg border border-stone-200 bg-stone-50/70 p-5">
              <h3 className="font-display text-base font-semibold text-stone-950">我的记录</h3>
              {item.body ? (
                <p className="mt-3 whitespace-pre-line text-sm leading-8 text-stone-700">{item.body}</p>
              ) : (
                <p className="mt-3 text-sm leading-7 text-stone-500">这里还没有补充说明，可以登录后添加观看、阅读或聆听记录。</p>
              )}
            </div>
          </div>
        </div>
      </article>
    );
  };

  const renderEducationItem = (item: EditableItem) => {
    const itemIndex = content[activeTab].findIndex((entry) => entry.id === item.id);
    const honors = item.honors || [];
    const courses = item.courses?.length ? item.courses : item.tags || [];
    const bodyItems = sentenceItems(item.body);

    return (
      <article
        key={item.id}
        className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-[0_10px_28px_rgba(15,23,42,0.06)]"
      >
        <div className="relative border-b border-slate-200 bg-slate-50 p-5">
          <div className="absolute inset-y-0 left-0 w-1 bg-blue-500/80" />
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-500">{item.date}</p>
              <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="font-display text-2xl font-semibold tracking-tight text-slate-950">{item.title}</h3>
                {item.subtitle ? <p className="text-base font-semibold text-slate-600">{item.subtitle}</p> : null}
              </div>
              {bodyItems.length ? (
                <div className="mt-3 ml-4 max-w-3xl space-y-1.5 text-sm leading-7 text-slate-700">
                  {bodyItems.map((bodyItem, bodyIndex) => (
                    <p key={`${bodyItem}-${bodyIndex}`} className="flex gap-2">
                      <span className="mt-[0.85em] h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                      <span>{bodyItem}</span>
                    </p>
                  ))}
                </div>
              ) : null}
            </div>
            <div className="flex items-start justify-start gap-3 lg:justify-end">
              <div className="flex flex-wrap items-start gap-3 lg:justify-end">
                {item.score ? (
                  <div className="min-w-[116px] rounded-lg border border-slate-200 bg-white px-4 py-3 text-center shadow-sm">
                    <p className="text-[11px] font-semibold tracking-[0.12em] text-slate-400">成绩 / GPA</p>
                    <p className="mt-1 text-xl font-semibold tracking-tight text-slate-950">{item.score}</p>
                  </div>
                ) : null}
                {item.rank ? (
                  <div className="min-w-[116px] rounded-lg border border-slate-200 bg-white px-4 py-3 text-center shadow-sm">
                    <p className="text-[11px] font-semibold tracking-[0.12em] text-slate-400">专业排名</p>
                    <p className="mt-1 text-xl font-semibold tracking-tight text-slate-950">{item.rank}</p>
                  </div>
                ) : null}
              </div>
              {isAdmin ? (
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(itemIndex, item)}
                    className="h-9 rounded-md border border-stone-200 bg-white p-2 text-stone-500 hover:text-stone-950"
                    aria-label={ui.labels.edit}
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(itemIndex)}
                    className="h-9 rounded-md border border-stone-200 bg-white p-2 text-stone-500 hover:text-red-600"
                    aria-label={ui.labels.delete}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ) : null}
            </div>
          </div>
          </div>

        <div className="grid gap-6 p-5 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <h4 className="text-sm font-semibold text-stone-950">在校任职</h4>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-stone-600">
                {(item.roles || []).map((role, roleIndex) => (
                  <li key={`${role}-${roleIndex}`} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                    <span>{role}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-stone-950">核心荣誉</h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {honors.map((honor, honorIndex) => (
                  <span key={`${honor}-${honorIndex}`} className="rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-semibold leading-5 text-amber-800">
                    {honor}
                  </span>
                ))}
              </div>
            </div>
        </div>

        {courses.length ? (
          <div className="border-t border-stone-200 px-5 py-4">
            <h4 className="text-sm font-semibold text-stone-950">专业课程</h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {courses.map((course, courseIndex) => (
                <span key={`${course}-${courseIndex}`} className="rounded-md bg-stone-100 px-2.5 py-1 text-xs font-semibold text-stone-600">
                  {course}
                </span>
              ))}
            </div>
          </div>
        ) : null}
      </article>
    );
  };

  const renderCertificateItem = (item: EditableItem, index: number) => {
    const itemIndex = content[activeTab].findIndex((entry) => entry.id === item.id);

    return (
      <article
        key={item.id}
        className="relative overflow-hidden rounded-lg border border-stone-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md"
      >
        <div className="absolute inset-x-0 top-0 h-1 bg-emerald-500/70" />
        <span className="absolute right-4 top-4 text-xs font-semibold tracking-[0.16em] text-stone-300">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-display pr-10 text-base font-semibold leading-6 tracking-tight text-stone-950">{item.title}</h3>
            {item.subtitle ? (
              <p className="mt-2 text-sm font-semibold leading-6 text-stone-600">
                <span className="mr-1 rounded-md border border-stone-200 bg-stone-100 px-2 py-0.5 text-xs text-stone-600">
                  颁发机构
                </span>
                {item.subtitle}
              </p>
            ) : null}
          </div>
          {isAdmin ? (
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={() => openEdit(itemIndex, item)}
                className="rounded-md border border-stone-200 bg-white p-2 text-stone-500 hover:text-stone-950"
                aria-label={ui.labels.edit}
              >
                <Edit3 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => removeItem(itemIndex)}
                className="rounded-md border border-stone-200 bg-white p-2 text-stone-500 hover:text-red-600"
                aria-label={ui.labels.delete}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ) : null}
        </div>
      </article>
    );
  };

  return (
    <section id="profile" className="relative z-40 -mt-6 pb-16">
      <div className="relative z-40 border-b border-slate-200 bg-white px-7 pt-0">
        <nav className="flex gap-9 overflow-x-auto text-base font-medium text-stone-600">
          {liveTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => selectTab(tab.id)}
              className={`relative shrink-0 px-0 py-3 transition ${
                activeTab === tab.id
                  ? "font-semibold text-teal-700"
                  : "text-stone-600 hover:text-stone-950"
              }`}
            >
              {tab.label}
              {tab.id !== "experience" && tab.id !== "interests" ? (
                <span className={`ml-1.5 ${activeTab === tab.id ? "text-teal-700" : "text-stone-400"}`}>
                  {tab.count}
                </span>
              ) : null}
              {activeTab === tab.id ? (
                <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-teal-600" />
              ) : null}
            </button>
          ))}
        </nav>
      </div>

      {isAdmin ? (
        <div className="flex items-center justify-between border-b border-stone-200 bg-white/60 px-5 py-3 text-sm sm:px-7">
          <p className="text-stone-500">{ui.labels.manage}</p>
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-2 rounded-md border border-stone-300 bg-white px-3 py-2 font-semibold text-stone-700 hover:border-stone-950 hover:text-stone-950"
          >
            <Plus className="h-4 w-4" />
            {currentTab.addLabel}
          </button>
        </div>
      ) : null}

      {tagOptions.length > 0 && activeTab !== "experience" && activeTab !== "interests" && !detail ? (
        <div className="flex flex-wrap gap-2 border-b border-stone-200 px-5 py-3 sm:px-7">
          <button
            type="button"
            onClick={() => setActiveTag("")}
            className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
              activeTag ? "bg-stone-100 text-stone-500" : "bg-stone-950 text-white"
            }`}
          >
            {ui.labels.all}
          </button>
          {tagOptions.map((tag, tagIndex) => (
            <button
              key={`${tag}-${tagIndex}`}
              type="button"
              onClick={() => setActiveTag(tag)}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                activeTag === tag ? "bg-stone-950 text-white" : "bg-stone-100 text-stone-500"
              }`}
            >
              #{tag}
            </button>
          ))}
        </div>
      ) : null}

      {detail?.tab === "interests" ? (
        renderInterestDetail(detail.item)
      ) : detail ? (
        <article className="border-b border-stone-200 px-3 py-7">
          <button
            type="button"
            onClick={() => setDetail(null)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-stone-500 hover:text-stone-950"
          >
            <ArrowLeft className="h-4 w-4" />
            {ui.labels.back}
          </button>
          <div className="mt-5 flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-stone-500">{detail.item.date}</p>
              <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-stone-950">{detail.item.title}</h2>
              {detail.item.subtitle ? (
                <p className="mt-2 whitespace-pre-line text-base font-medium text-stone-500">{detail.item.subtitle}</p>
              ) : null}
              <Tags tags={detail.item.tags} />
            </div>
            {isAdmin ? (
              <button
                type="button"
                onClick={() => openEdit(content[detail.tab].findIndex((item) => item.id === detail.item.id), detail.item)}
                className="inline-flex items-center gap-2 rounded-md border border-stone-300 bg-white px-3 py-2 text-sm font-semibold text-stone-700 hover:border-stone-950 hover:text-stone-950"
              >
                <Edit3 className="h-4 w-4" />
                {ui.labels.edit}
              </button>
            ) : null}
          </div>
          <DetailContent content={detail.item.content || detail.item.body} />
        </article>
      ) : activeTab === "interests" ? (
        <div className="border-b border-stone-200">
          {interestView ? (
            <div className="border-b border-stone-200 px-3 py-5">
              <button
                type="button"
                onClick={() => {
                  setActiveTag("");
                  setOpenInterestId(null);
                  setInterestView(null);
                }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-stone-500 hover:text-stone-950"
              >
                <ArrowLeft className="h-4 w-4" />
                {ui.labels.back}
              </button>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTag("");
                    setOpenInterestId(null);
                  }}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                    activeTag ? "bg-stone-100 text-stone-500" : "bg-stone-950 text-white"
                  }`}
                >
                  {ui.labels.all}
                </button>
                {Array.from(
                  new Set(
                    content.interests
                      .filter((item) => (item.interestType || "screen") === interestView)
                      .flatMap((item) => item.tags || []),
                  ),
                ).map((tag, tagIndex) => (
                  <button
                    key={`${tag}-${tagIndex}`}
                    type="button"
                    onClick={() => {
                      setActiveTag(tag);
                      setOpenInterestId(null);
                    }}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                      activeTag === tag ? "bg-stone-950 text-white" : "bg-stone-100 text-stone-500"
                    }`}
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>
          ) : null}
          {(interestView ? interestGroups.filter((group) => group.id === interestView) : interestGroups).map((group) =>
            renderInterestSection(group),
          )}
        </div>
      ) : activeTab === "experience" ? (
        <div className="border-b border-stone-200">
          {experienceGroups.map((group) => {
            const groupItems =
              group.id === "skills"
                ? content[activeTab].filter((item) => item.category === "skills")
                : visibleItems.filter((item) => (item.category || "work") === group.id);
            if (groupItems.length === 0) return null;
            const groupStyle = groupStyles[group.id];
            const GroupIcon = groupStyle.icon;

            return (
              <section key={group.id} className="border-b border-stone-200 py-7">
                <div className="px-3">
                  <div className="flex items-center gap-4">
                    <span className={`grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br ${groupStyle.tone} text-white shadow-sm`}>
                      <GroupIcon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <h2 className="font-display text-xl font-semibold leading-10 tracking-tight text-stone-950">{group.label}</h2>
                    </div>
                  </div>
                </div>
                {group.id === "work" ? (
                  <div className="mt-5 grid gap-4 px-3">
                    {groupItems.map((item) => renderWorkItem(item))}
                  </div>
                ) : group.id === "education" ? (
                  <div className="mt-5 grid gap-5 px-3">
                    {groupItems.map((item) => renderEducationItem(item))}
                  </div>
                ) : group.id === "skills" ? (
                  <div className="mt-5 grid gap-4 px-3 md:grid-cols-3">
                    {groupItems.map((item, itemIndex) => renderSkillItem(item, itemIndex))}
                  </div>
                ) : group.id === "certificates" ? (
                  <div className="mt-5 grid gap-4 px-3 sm:grid-cols-2 lg:grid-cols-3">
                    {groupItems.map((item, itemIndex) => renderCertificateItem(item, itemIndex))}
                  </div>
                ) : (
                  <div className="mt-4">
                    {groupItems.map((item) =>
                      renderItem(item, content[activeTab].findIndex((entry) => entry.id === item.id), false),
                    )}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      ) : (
        <div className="border-b border-stone-200">
          {visibleItems.map((item) =>
            renderItem(item, content[activeTab].findIndex((entry) => entry.id === item.id), true),
          )}
        </div>
      )}

      {editing ? (
        <EntryModal
          title={editing.index === null ? currentTab.addLabel : `${ui.labels.edit}${currentTab.label}`}
          activeTab={activeTab}
          draft={editing.draft}
          setDraft={(draft) => setEditing({ ...editing, draft })}
          onClose={() => setEditing(null)}
          onSave={saveEntry}
        />
      ) : null}
    </section>
  );
}
