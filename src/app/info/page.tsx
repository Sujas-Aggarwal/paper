"use client";
import { useRouter } from "next/navigation";

function page() {
  const router = useRouter();
  return (
    <div className="flex justify-center items-center p-16 gap-20">
      <svg
        viewBox="0 0 64 64"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-[80px] fixed left-20 top-20 button p-2"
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
          stroke-linecap="round"
          stroke-linejoin="round"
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
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione nobis
          obcaecati voluptatibus optio dolores vel, perspiciatis aspernatur
          quibusdam unde saepe quisquam iste cumque. Quod repudiandae sunt
          reprehenderit molestias blanditiis! Quae? Minima deserunt iure
          aspernatur illo sapiente itaque harum, tempore repellendus sequi ipsum
          alias esse repudiandae facere ipsa numquam dolores error aliquid.
          Facilis officia quaerat fuga autem voluptatibus nulla saepe quis. Quis
          itaque voluptatibus placeat laborum omnis veniam provident porro
          exercitationem reiciendis deserunt nesciunt eligendi molestias, rerum
          inventore quibusdam iure minima, corrupti numquam atque, repellat
          aspernatur aliquid excepturi! Voluptatem, quaerat ratione. Beatae
          cumque repudiandae repellendus cum a esse dolor voluptates at enim
          praesentium sapiente blanditiis aperiam nisi et, aspernatur aliquid
          dolorum aut laboriosam voluptatibus ex harum iure. Libero nostrum
          saepe cupiditate! Expedita ipsam placeat eum sequi sapiente a sint
          neque? Consequatur maxime eius nihil minus corrupti hic cumque,
          expedita eaque quod porro accusamus possimus molestias error nesciunt
          odio architecto nemo alias. Omnis vel voluptatum perspiciatis sapiente
          quae reiciendis dolores dignissimos debitis. Dignissimos doloribus
          placeat dolorum sunt excepturi adipisci, perspiciatis non iusto ipsa
          unde nihil incidunt facilis debitis eos rerum ratione sapiente!
          Doloribus adipisci nemo laudantium similique consequuntur at nam totam
          neque deleniti necessitatibus! Iste, provident quod veritatis iure
          vero consectetur aliquam ad facilis eum nam, saepe accusantium unde
          aperiam neque. Ut? Quam alias delectus cum modi laboriosam nam placeat
          magnam enim, distinctio nostrum. Eius praesentium asperiores est
          soluta nam impedit amet illo voluptatem placeat, enim voluptate quia
          deserunt, delectus earum tenetur. Asperiores, quos! Tenetur recusandae
          repellat accusamus! Unde, accusantium quisquam? Fugit quidem vitae
          optio. Debitis ducimus et maiores vero dolorum aliquid, sed reiciendis
          facilis maxime saepe minima perferendis atque placeat. Fugit! Sed
          recusandae, animi repellat dolorem fugit odit magni iste ipsa et,
          voluptatem at veniam consectetur vitae molestiae numquam sunt adipisci
          autem suscipit doloremque pariatur eos, fuga esse? Facilis, harum.
          Odio!
        </p>
      </div>
    </div>
  );
}

export default page;
