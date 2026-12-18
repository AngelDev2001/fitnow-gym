import {AppDownloadSection} from "@/components/sections/app-download-section";
import {ContactSection} from "@/components/sections/contact-section";
import {FacilitiesSection} from "@/components/sections/facilities-section";
import {HeroSlider} from "@/components/sections/hero-slider";
import {LocationsSection} from "@/components/sections/locations-section";
import {PlansSection} from "@/components/sections/plans-section";
import {RulesSection} from "@/components/sections/rules-section";

export default function HomePage() {
    return (
        <>
                <HeroSlider />
                <LocationsSection />
                <FacilitiesSection />
                <AppDownloadSection />
                <PlansSection />
                <RulesSection />
                <ContactSection />
        </>
    );
}