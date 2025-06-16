import React from "react";
import GlobalButton from "./GlobalButton";
import { CirclePlus } from "lucide-react";
import PageContainer from "./PageContainer";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="flex flex-col items-center w-full">
      <PageContainer>
        <div className="grid lg:px-0 px-10 grid-cols-1 lg:grid-cols-2 gap-16 py-10">
          <div className="flex flex-col gap-6">
            <h2 className="font-bold text-[20px]">О нас</h2>
            <span>
              QIS Строительная химия более 7 лет предоставляет услуги в области
              строительной химии, в первую очередь в области гидроизоляции, с
              опытной и профессиональной командой. Будучи новым лицом в
              строительном секторе, QIS демонстрирует устойчивый рост благодаря
              производству качественной продукции, предоставлению правильных
              решений при применении и постоянной разработке новых продуктов.
            </span>
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="font-bold text-[20px]">Меню</h2>
            <Link
              className="transition-all hover:text-[rgba(0,0,0,.5)]"
              href={"/"}
            >
              Главная
            </Link>
          </div>
        </div>
      </PageContainer>
      <div className="bg-[#222222] w-full py-5 flex justify-center">
        <Link href={"tel:+79853336009"}>
          <GlobalButton icon={<CirclePlus />} text="Онлайн оплата" />
        </Link>
      </div>
    </footer>
  );
}
