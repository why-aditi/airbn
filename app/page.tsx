import { fetchListing } from "@/lib/fetch-listing";
import GalleryProvider from "@/components/GalleryProvider";
import DatesProvider from "@/components/DatesProvider";
import TopNav from "@/components/sections/TopNav";
import StickySubNav from "@/components/sections/StickySubNav";
import TitleBlock from "@/components/sections/TitleBlock";
import HeroGrid from "@/components/sections/HeroGrid";
import ListingSummary from "@/components/sections/ListingSummary";
import GuestFavoriteBadge from "@/components/sections/GuestFavoriteBadge";
import HostSummaryRow from "@/components/sections/HostSummaryRow";
import Highlights from "@/components/sections/Highlights";
import TranslationBanner from "@/components/sections/TranslationBanner";
import Description from "@/components/sections/Description";
import WhereYoullSleep from "@/components/sections/WhereYoullSleep";
import Amenities from "@/components/sections/Amenities";
import Calendar from "@/components/sections/Calendar";
import ReviewsHeadline from "@/components/sections/ReviewsHeadline";
import ReviewCards from "@/components/sections/ReviewCards";
import WhereYoullBe from "@/components/sections/WhereYoullBe";
import MeetYourHost from "@/components/sections/MeetYourHost";
import ThingsToKnow from "@/components/sections/ThingsToKnow";
import MoreStaysNearby from "@/components/sections/MoreStaysNearby";
import BookingWidget from "@/components/sections/BookingWidget";


export const dynamic = "force-dynamic";

export default async function Page() {
  const listing = await fetchListing();

  return (
    <GalleryProvider listing={listing}>
      <DatesProvider>
      <TopNav />
      <StickySubNav
        price={listing.price}
        rating={listing.rating}
        reviewCount={listing.reviewCount}
      />

      <main className="mx-auto max-w-content px-6 pb-20">
        <TitleBlock title={listing.title} />

        <section id="photos" className="scroll-mt-20">
          <HeroGrid photos={listing.heroPhotos} />
        </section>

        {/* two-column: content + sticky booking widget (un-sticks when this
            grid ends, i.e. before Reviews/Location — see README) */}
        <div className="grid grid-cols-1 gap-x-20 lg:grid-cols-[1fr_384px]">
          <div className="flex flex-col gap-8 border-border-light py-8">
            <div id="listing-summary">
              <ListingSummary heading={listing.summaryHeading} meta={listing.meta} />
            </div>
            <GuestFavoriteBadge rating={listing.rating} reviewCount={listing.reviewCount} />
            <HostSummaryRow name={listing.host.name} yearsHosting={listing.host.yearsHosting} />
            <div className="border-t border-border-light pt-8">
              <Highlights items={listing.highlights} />
            </div>
            <TranslationBanner />
            <div className="border-t border-border-light pt-8">
              <Description text={listing.description} />
            </div>
            <div className="border-t border-border-light pt-8">
              <WhereYoullSleep rooms={listing.rooms} />
            </div>
            <div id="amenities" className="scroll-mt-20 border-t border-border-light pt-8">
              <Amenities amenities={listing.amenities} total={listing.amenitiesTotal} />
            </div>
            <div className="border-t border-border-light pt-8">
              <Calendar city="Candolim" />
            </div>
          </div>

          <aside className="hidden py-8 lg:block">
            <div className="sticky top-24">
              <BookingWidget listing={listing} />
            </div>
          </aside>
        </div>

        {/* full-width below the grid */}
        <div className="flex flex-col gap-4">
          <ReviewsHeadline
            rating={listing.rating}
            histogram={listing.ratingHistogram}
            categories={listing.ratingCategories}
          />
          <ReviewCards reviews={listing.reviews} pills={listing.reviewPills} total={listing.reviewCount} />
          <WhereYoullBe location={listing.location} neighbourhood={listing.neighbourhood} />
          <MeetYourHost host={listing.host} />
          <ThingsToKnow items={listing.thingsToKnow} />
          <MoreStaysNearby items={listing.nearby} />
        </div>
      </main>
      </DatesProvider>
    </GalleryProvider>
  );
}
