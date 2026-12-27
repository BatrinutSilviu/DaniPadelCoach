import type { Metadata } from "next";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Pricing from "@/components/Pricing";
import Locations from "@/components/Locations";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";
import Events from "@/components/Events";
import Sponsors from "@/components/Sponsors";
import { CourseSelectionProvider } from "@/components/CourseSelection";
import ComingSoon from "@/components/ComingSoon";
import { prisma } from "@/lib/prisma";
import { isHiddenFromVisitor } from "@/lib/maintenance";
import { todayDateStr } from "@/lib/date";
import { PREVIEW_IMAGE, SITE_URL, community, contact, locations } from "@/lib/site";

// Services come from the database, so render on each request.
export const dynamic = "force-dynamic";

// The "coming soon" page stays out of search results.
export async function generateMetadata(): Promise<Metadata> {
  if (await isHiddenFromVisitor()) return { robots: { index: false } };
  return { alternates: { canonical: "/" } };
}

// The academy, for search engines. Only facts shown on the page.
const academy = {
  "@context": "https://schema.org",
  "@type": "SportsOrganization",
  name: "Act!ve Padel Academy",
  sport: "Padel",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logos/active-padel-academy.svg`,
  image: `${SITE_URL}${PREVIEW_IMAGE}`,
  telephone: contact.phoneHref.replace("tel:", ""),
  areaServed: "Timișoara",
  location: locations.map((l) => ({ "@type": "Place", name: l.name, address: l.area })),
  parentOrganization: { "@type": "SportsOrganization", name: "Active Timișoara", url: community.website },
  sameAs: [contact.instagram, contact.facebook],
};

export default async function Home() {
  if (await isHiddenFromVisitor()) return <ComingSoon />;

  const services = await prisma.service.findMany({
    where: { isActive: true },
    orderBy: { order: "asc" },
    select: {
      id: true,
      slug: true,
      name: true,
      durationMin: true,
      capacity: true,
      forKids: true,
      priceTiers: { orderBy: { order: "asc" }, select: { label: true, location: true, price: true } },
      venues: { where: { isOffered: true }, select: { location: true } },
    },
  });

  const events = await prisma.event.findMany({
    where: { date: { gte: todayDateStr() } },
    orderBy: [{ date: "asc" }, { startTime: "asc" }],
    select: { id: true, title: true, date: true, startTime: true, location: true, description: true },
  });

  const sponsors = await prisma.sponsor.findMany({
    orderBy: { order: "asc" },
    select: { id: true, name: true, url: true, logoBg: true, updatedAt: true },
  });

  return (
    <CourseSelectionProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(academy).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main>
        <Hero />
        <About />
        <Pricing services={services} />
        <Booking services={services} />
        <Locations />
        <Events events={events} />
        <Sponsors sponsors={sponsors} />
      </main>
      <Footer />
    </CourseSelectionProvider>
  );
}
