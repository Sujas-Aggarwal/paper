"use client";
import { useRouter } from "next/navigation";

function page() {
  const router = useRouter();
  return (
    <div className="flex flex-col justify-center items-center py-10 px-6 md:p-16 gap-8 md:gap-20">
      <svg
        viewBox="0 0 64 64"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-[80px] md:fixed left-20 top-20 button p-2"
        onClick={() => {
          router.push("/");
        }}
        role="img"
        preserveAspectRatio="xMidYMid meet"
        fill="#000000"
      >
        <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          {" "}
          <g fill="#6bde3b">
            {" "}
            <path d="M3 18L19 2v10h42v12H19v10z"> </path>{" "}
            <path d="M14 46.3c0-3.5-2.7-6.3-6-6.3H2v22h6c3.3 0 6-2.8 6-6.3c0-1.8-.7-3.5-1.9-4.7c1.2-1.2 1.9-2.8 1.9-4.7M8 58.6H5.1v-5.9H8c1.7 0 3 1.3 3 3s-1.3 2.9-3 2.9m0-9.3H5.1v-5.9H8c1.7 0 3 1.3 3 3s-1.3 2.9-3 2.9">
              {" "}
            </path>{" "}
            <path d="M40 58.6c-1.7 0-3-1.3-3-3v-9.3c0-1.6 1.3-3 3-3s3 1.3 3 3h3c0-3.5-2.7-6.3-6-6.3s-6 2.8-6 6.3v9.3c0 3.5 2.7 6.3 6 6.3s6-2.8 6-6.3h-3c0 1.7-1.3 3-3 3">
              {" "}
            </path>{" "}
            <path d="M62 40h-3.2L55 49.5h-2V40h-3v22h3v-9.5h2l3.8 9.5H62l-4.4-11z">
              {" "}
            </path>{" "}
            <path d="M27 62h3l-4-22h-5l-3 22h3l.8-6.1h4.1L27 62m-4.7-9.4l1.3-9.4l1.7 9.4h-3">
              {" "}
            </path>{" "}
          </g>{" "}
        </g>
      </svg>
      <div className="max-w-2xl mono flex flex-col gap-4">
        <h1 className="text-start text-3xl/loose font-bold text-[var(--main-color)]">
          What is Paper?
        </h1>
        <p className="text-md/relaxed">
          Paper is a{" "}
          <span className="text-[var(--main-color)] font-bold">
            privacy-first
          </span>{" "}
          online text editor and note keeping app which provides intuitive
          distraction free UI to keep your thoughts organized and be as
          productive with your writing as possible. <br />
        </p>
        <p className="text-[var(--main-color)] font-bold text-md/relaxed">
          All data is processed and preserved locally with no data being shared
          with any server or any third party services which ensures complete
          privacy and full offline access to your data. <br />
          Each word you write is encrypted properly with care with advanced
          encryption standard techniques to ensure no one other than you can
          access what you write.
        </p>
        <p className="text-md/relaxed">
          Paper is inspired by the Sleek minimalistic look and feel of{" "}
          <a
            className="text-[var(--main-color)] font-bold"
            href="https://blank.page"
            target="_blank"
          >
            @blank.page
          </a>
          . Which offers an great and neat working space to organize
          your thoughts or quickly take note of something including but not
          limited to ideas, meeting notes etc.
        </p>
        <p className="text-md/relaxed">
          <span className="text-[var(--main-color)] font-bold">
            If such note keeping apps already exists, why make it from scratch
            again?
          </span>{" "}
          <br />
          Well, for multiple reasons: <br />
          - The data is stored on server in most of such platforms which I don't
          like very much <br />
          - Generally require paid membership for even basic functionalities
          like multiple page support etc. <br />
          - No Password Protection for my notes, anyone with access to my device can read them. <br />
        </p>
        <p className="text-md/relaxed">
          Don't get me wrong, I personally love{" "}
          <a
            className="text-[var(--main-color)] font-bold"
            href="https://blank.page"
            target="_blank"
          >
            @blank.page
          </a>{" "}
          and other such apps which makes my life a lot easier and even have
          tried the premium for some of them. But due to the issues mentioned above and
          lack of open source intent, I wanted to create a version which is more
          personalized.
        </p>
        <p className="text-md/relaxed">
          Just think of it as what{" "}
          <a
            className="text-[var(--main-color)] font-bold"
            href="https://obsidian.md/"
            target="_blank"
          >
            @obsidian
          </a>{" "}
          is to{" "}
          <a
            className="text-[var(--main-color)] font-bold"
            href="https://notion.com"
            target="_blank"
          >
            @notion
          </a>
          .
        </p>
        <p className="text-md/relaxed">
          <span className="text-[var(--main-color)] font-bold">
            What it can't do?
          </span>{" "}
          <br />
          In order to ensure complete protection of your data and offline usage,
          you need to compromise on sync features which prevents us from syncing
          your notes across your devices. <br />
          Also, It does not support rich text aka markdown yet. <br />
          In return, you get blazing fast read and write, offline data access,
          and advanced security.
        </p>
        <p className="text-md/relaxed">
          If you have any feature request, feel free to send me a mail at with
          subject "Feature Request: Paper" - <br />
          <a
            className="text-[var(--main-color)] font-bold"
            href="mailto:&#115;&#117;&#106;&#97;&#115;&#107;&#104;&#97;&#100;&#114;&#105;&#97;&#64;&#103;&#109;&#97;&#105;&#108;&#46;&#99;&#111;&#109;"
          >
            sujaskhadria[at]gmail[dot]com
          </a>
        </p>
        <p className="text-md/relaxed text-black dark:text-[var(--main-color)] font-bold text-center dark:bg-black/10 bg-[var(--main-color)]   p-8">
          © Sujas Khadria, 2025. Built for the future.
        </p>
      </div>
    </div>
  );
}

export default page;
