'use client';

import {useEffect, useState} from 'react';
import {EnrollmentModal} from '@/components/enrollment-modal';
import {MobileStickyBar} from '@/components/mobile-sticky-bar';
import {BranchesSection} from '@/components/sections/branches-section';
import {ContactSection} from '@/components/sections/contact-section';
import {FacilitiesSection} from '@/components/sections/facilities-section';
import {HeroSection} from '@/components/sections/hero-section';
import {PlansSection} from '@/components/sections/plans-section';
import {RulesSection} from '@/components/sections/rules-section';
import type {BranchId, PlanId} from '@/lib/gym-data';

export default function HomePage() {
    const [enrollmentOpen, setEnrollmentOpen] = useState(false);
    const [selectedPlanId, setSelectedPlanId] = useState<PlanId>('fitnow');
    const [selectedBranchId, setSelectedBranchId] = useState<BranchId>('canevaro');

    useEffect(() => {
        function handleHeaderTrigger() {
            setEnrollmentOpen(true);
        }

        window.addEventListener('fitnow:open-enrollment', handleHeaderTrigger);
        return () => {
            window.removeEventListener('fitnow:open-enrollment', handleHeaderTrigger);
        };
    }, []);

    function handleSelectBranchAndEnroll(branchId: BranchId) {
        setSelectedBranchId(branchId);
        setEnrollmentOpen(true);
    }

    function handleSelectPlanAndEnroll(planId: PlanId) {
        setSelectedPlanId(planId);
        setEnrollmentOpen(true);
    }

    return (
        <>
            <HeroSection onOpenEnrollment={() => setEnrollmentOpen(true)} />
            <BranchesSection onSelectBranch={handleSelectBranchAndEnroll} />
            <FacilitiesSection />
            <PlansSection onSelectPlan={handleSelectPlanAndEnroll} />
            <RulesSection />
            <ContactSection />

            <MobileStickyBar onOpenEnrollment={() => setEnrollmentOpen(true)} />

            <EnrollmentModal
                open={enrollmentOpen}
                onClose={() => setEnrollmentOpen(false)}
                selectedPlanId={selectedPlanId}
                onSelectPlan={setSelectedPlanId}
                selectedBranchId={selectedBranchId}
                onSelectBranch={setSelectedBranchId}
            />
        </>
    );
}