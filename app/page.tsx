import BrandSlider from "@/components/BrandSlider/BrandSlider";
import CheckText from "@/components/CheckText";
import GlobalButton from "@/components/GlobalButton";
import HeroCard from "@/components/HeroCard/HeroCard";
import HeroSlider from "@/components/HeroSlider/HeroSlider";
import PageContainer from "@/components/PageContainer";
import ProductGroupSlider from "@/components/ProductGroupSlider/ProductGroupSlider";
import ReferenceSlider from "@/components/ReferenceSlider/ReferenceSlider";
import SectionHeader from "@/components/SectionHeader";
import {
  Archive,
  Building2,
  Bus,
  Headphones,
  PhoneCall,
  Smile,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col !overflow-hidden">
      <section className="h-[500px] relative">
        <HeroSlider />
        <HeroCard />
      </section>
      <section className="h-auto flex justify-center pt-[24rem] md:pt-[12rem] lg:pt-32 pb-16">
        <PageContainer>
          <div className="grid grid-cols-1 lg:grid-cols-2 justify-center gap-8">
            <div className="flex flex-col gap-2 lg:items-start items-center">
              <SectionHeader width="110px" text="О нас" />
              <div className="flex flex-col lg:items-start items-center gap-6">
                <h2 className="text-[26px] font-bold">О нашей компании</h2>
                <p>
                  QIS Строительная Химия более 7 лет предоставляет услуги в области строительной химии, в первую очередь в области гидроизоляции, с опытной и профессиональной командой. QIS, являясь новым лицом в строительном секторе, демонстрирует устойчивый рост благодаря производству качественной продукции, предоставлению правильных решений при применении и постоянной разработке новых продуктов. Продукция QIS, производимая на заводах в Коджаэли и Самсуне, поставляется во все регионы Турции и за рубеж, и успешно используется во многих значимых проектах.
                </p>
              </div>
              <div className="flex lg:flex-row flex-col lg:gap-16 gap-4 py-6">
                <div className="flex flex-col justify-between gap-4">
                  <CheckText text={"Удовлетворенность клиентов"} />
                  <CheckText text={"Техническая поддержка решений"} />
                  <CheckText text={"Сильная команда"} />
                </div>
                <div className="flex flex-col justify-between gap-4">
                  <CheckText text={"Продукция с высоким соотношением цена/качество"} />
                  <CheckText text={"Надежный сервис"} />
                  <CheckText text={"Сильные рекомендации"} />
                </div>
              </div>
            </div>
            <div className="relative flex justify-center">
              <Image
                className="object-cover rounded-[5px_5px_5px_140px]"
                src="/assets/aboutimg.jpg"
                alt="about"
                width={500}
                height={500}
              />
            </div>
          </div>
        </PageContainer>
      </section>
      <section className="pt-8 select-none pointer-events-none relative flex justify-center w-full bg-[#162a61]">
        <Image
          className="object-cover object-top"
          src="/assets/shape.png"
          alt="shape"
          fill
        />
        <PageContainer>
          <div className="flex flex-col items-center">
            <SectionHeader width="160px" text="Мы в цифрах" />
            <h2 className="font-bold text-white text-center text-[24px]">
              Что мы сделали до сегодняшнего дня?
            </h2>
            <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-4 lg:gap-0 lg:grid-cols-5 pt-12 pb-8 w-full z-1">
              <div className="flex flex-col items-center gap-2">
                <div className="py-5 px-5 bg-white rounded-full">
                  <Smile color="#246fcc" />
                </div>
                <span className="text-white text-[24px] font-bold">
                  500<span className="ms-1">+</span>
                </span>
                <span className="text-white">Довольный клиент</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="py-5 px-5 bg-white rounded-full">
                  <Bus color="#246fcc" />
                </div>
                <span className="text-white text-[24px] font-bold">150</span>
                <span className="text-white">Ассортимент продукции</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="py-5 px-5 bg-white rounded-full">
                  <Archive color="#246fcc" />
                </div>
                <span className="text-white text-[24px] font-bold">3</span>
                <span className="text-white text-center">Производственное предприятие</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="py-5 px-5 bg-white rounded-full">
                  <Headphones color="#246fcc" />
                </div>
                <span className="text-white text-[24px] font-bold">
                  100<span className="ms-1">+</span>
                </span>
                <span className="text-white">Важный проект</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="py-5 px-5 bg-white rounded-full">
                  <Building2 color="#246fcc" />
                </div>
                <span className="text-white text-[24px] font-bold">20</span>
                <span className="text-white">Экспорт в страны</span>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>
      <section className="h-auto relative pt-6">
        <div className="flex justify-center pt-4 pb-12">
          <PageContainer>
            <h2 className="text-[26px] font-bold pb-4">Наши группы продукции</h2>
            <ProductGroupSlider />
          </PageContainer>
        </div>
      </section>
      <section className="h-auto py-16 flex justify-center relative select-none">
        <Image
          className="object-cover object-center"
          src="/assets/contact-us.jpg"
          alt="contact"
          fill
        />
        <div className="w-full h-full bg-[rgba(0,0,0,.4)] absolute top-0 left-0 z-1"></div>
        <div className="flex flex-col gap-3 justify-center items-center z-2">
          <p className="text-white text-[24px] font-bold text-center">
            Свяжитесь с нами для профессиональных решений
          </p>
          <Link href={"tel:+79853336009"}><GlobalButton icon={<PhoneCall />} text="Позвоните нам" /></Link>
        </div>
      </section>
      <section className="h-auto py-8">
        <div className="flex justify-center py-5">
          <PageContainer>
            <div className="flex flex-col items-start w-full">
              <SectionHeader width="auto" text="Галерея" />
              <h2 className="text-[26px] font-bold">Наши проекты</h2>
            </div>
          </PageContainer>
        </div>
        <div className="w-full">
          <ReferenceSlider />
        </div>
      </section>
      <section className="h-auto py-8">
        <div className="flex justify-center py-5">
          <PageContainer>
            <BrandSlider />
          </PageContainer>
        </div>
      </section>
    </main>
  );
}
