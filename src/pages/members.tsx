import React, { useState, useEffect, useMemo } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { MemberCard } from '../components/MemberCard';
import membersData from '../data/members.json';
import { setPageSeo } from '../utils/seo';

interface Member {
    s_no: number;
    company: string;
    zone: string;
    district: string;
    owner: string;
    address: string;
    mobile: string;
    aadhar?: string;
    gst?: string;
    imageUrl?: string;
    image?: string;
    driveUrl?: string;
    drive_link?: string;
    photo?: string;
}

const getMemberZone = (district?: string, explicitZone?: string): string => {
    if (explicitZone) return explicitZone.toUpperCase();
    const d = (district || '').toUpperCase().trim();
    if (d === 'CHENNAI') return 'CHENNAI';
    if (d === 'NEYVELI') return 'NEYVELI';
    if (d === 'TUTICORIN' || d === 'THOOTHUKUDI') return 'TUTICORIN';
    return 'METTUR';
};

const ZONE_SLUG_TO_ID: Record<string, string> = {
    mettur: 'METTUR',
    neyveli: 'NEYVELI',
    chennai: 'CHENNAI',
    tuticorin: 'TUTICORIN',
    thoothukudi: 'TUTICORIN'
};

const ZONE_ID_TO_SLUG: Record<string, string> = {
    METTUR: 'mettur',
    NEYVELI: 'neyveli',
    CHENNAI: 'chennai',
    TUTICORIN: 'tuticorin'
};

const ZONES = [
    { id: 'ALL', label: 'All Zones' },
    { id: 'METTUR', label: 'Mettur Zone' },
    { id: 'NEYVELI', label: 'Neyveli Zone' },
    { id: 'CHENNAI', label: 'Chennai Zone' },
    { id: 'TUTICORIN', label: 'Tuticorin Zone' }
];

const ZONE_SEO: Record<string, { title: string; description: string; h1: string; intro: string }> = {
    ALL: {
        title: 'Members Directory | TamilNadu Flyash Product Manufacturer Association',
        description: 'Find TNFAPMFRA association members and fly ash brick manufacturers across Tamil Nadu, including Mettur, Chennai, Neyveli and Tuticorin zones.',
        h1: 'Fly Ash Brick Manufacturers Association Members Directory',
        intro: 'Connecting you with certified high-quality Fly Ash Bricks manufacturers across Tamil Nadu. Filter by zone (Mettur, Neyveli, Chennai, Tuticorin) or search for specific members below.'
    },
    METTUR: {
        title: 'Fly Ash Brick Manufacturers in Mettur | TNFAPMFRA Members',
        description: 'Find fly ash brick manufacturers in Mettur. Explore TNFAPMFRA members, company details, contact numbers and addresses.',
        h1: 'Fly Ash Brick Manufacturers Directory in Mettur',
        intro: 'Find fly ash brick manufacturers in Coimbatore, Erode, Tiruppur, Salem, Namakkal, Karur and other districts under the Mettur Zone of TNFAPMFRA. Explore our member directory and connect with manufacturers directly.'
    },
    TUTICORIN: {
        title: 'Fly Ash Brick Manufacturers in Tuticorin Zone | TNFAPMFRA',
        description: 'Explore 68 fly ash brick manufacturers in Tuticorin Zone, including Thoothukudi, Madurai, Virudhunagar and Tenkasi, with contact numbers.',
        h1: 'Fly Ash Brick Manufacturers in Tuticorin Zone',
        intro: 'Find fly ash brick manufacturers across Thoothukudi, Madurai, Virudhunagar, Tenkasi, Tirunelveli and other districts under the Tuticorin Zone of TNFAPMFRA. Explore our member directory and connect with manufacturers directly.'
    },
    NEYVELI: {
        title: 'Fly Ash Brick Manufacturers in Neyveli Zone | TNFAPMFRA',
        description: 'Find 35 fly ash brick manufacturers in Neyveli Zone, including Trichy, Perambalur and Pudukkottai, with member contact details.',
        h1: 'Fly Ash Brick Manufacturers in Neyveli Zone',
        intro: 'Find fly ash brick manufacturers across Trichy, Perambalur, Pudukkottai, Cuddalore, Thanjavur and Ariyalur under the Neyveli Zone of TNFAPMFRA. Explore our member directory and connect with manufacturers directly.'
    },
    CHENNAI: {
        title: 'Fly Ash Brick Manufacturers in Chennai Zone | TNFAPMFRA',
        description: 'Find 38 fly ash brick manufacturers in Chennai Zone, covering Kanchipuram, Thiruvallur and Chengalpattu, with member contact details.',
        h1: 'Fly Ash Brick Manufacturers in Chennai Zone',
        intro: 'Find fly ash brick manufacturers across Chennai, Kanchipuram, Thiruvallur and Chengalpattu under the Chennai Zone of TNFAPMFRA. Explore our member directory and connect with manufacturers directly for your construction requirements.'
    }
};

const MEMBERS_LIST = membersData as Member[];

const ZONE_COUNTS: Record<string, number> = {
    ALL: MEMBERS_LIST.length,
    METTUR: MEMBERS_LIST.filter(m => getMemberZone(m.district, m.zone) === 'METTUR').length,
    NEYVELI: MEMBERS_LIST.filter(m => getMemberZone(m.district, m.zone) === 'NEYVELI').length,
    CHENNAI: MEMBERS_LIST.filter(m => getMemberZone(m.district, m.zone) === 'CHENNAI').length,
    TUTICORIN: MEMBERS_LIST.filter(m => getMemberZone(m.district, m.zone) === 'TUTICORIN').length
};

export const Members = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedZone, setSelectedZone] = useState('ALL');
    const [selectedDistrict, setSelectedDistrict] = useState('ALL');
    const [filteredMembers, setFilteredMembers] = useState<Member[]>([]);
    const location = useLocation();
    const navigate = useNavigate();
    const { zone: zoneRouteParam } = useParams<{ zone?: string }>();

    const zones = ZONES;
    const membersList = MEMBERS_LIST;
    const zoneCounts = ZONE_COUNTS;

    const activeZoneObj = zones.find(z => z.id === selectedZone);
    const zoneShortName = activeZoneObj ? activeZoneObj.label.replace(/\s+Zone$/i, '') : selectedZone;

    // Dynamically calculate districts and counts for whichever zone is currently selected
    const { currentZoneDistricts, districtCounts } = useMemo(() => {
        if (selectedZone === 'ALL') {
            return { currentZoneDistricts: [] as string[], districtCounts: {} as Record<string, number> };
        }

        const zoneMembers = membersList.filter(m => getMemberZone(m.district, m.zone) === selectedZone);
        const counts: Record<string, number> = {};

        zoneMembers.forEach(m => {
            const dist = (m.district || '').toUpperCase().trim();
            if (dist) {
                counts[dist] = (counts[dist] || 0) + 1;
            }
        });

        // Sort by count descending, then alphabetically
        const sortedDistricts = Object.keys(counts).sort((a, b) => {
            if (counts[b] !== counts[a]) {
                return counts[b] - counts[a];
            }
            return a.localeCompare(b);
        });

        return {
            currentZoneDistricts: ['ALL', ...sortedDistricts],
            districtCounts: counts
        };
    }, [selectedZone, membersList]);

    // Sync state with route param (/members/:zone) and redirect legacy ?zone= query URLs
    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const zoneParam = params.get('zone');
        const districtParam = params.get('district');

        if (zoneParam) {
            const lowerZone = zoneParam.toLowerCase().trim();
            const mappedZoneId = ZONE_SLUG_TO_ID[lowerZone];
            if (mappedZoneId) {
                const targetSlug = ZONE_ID_TO_SLUG[mappedZoneId];
                params.delete('zone');
                const remainingQuery = params.toString();
                navigate(`/members/${targetSlug}${remainingQuery ? `?${remainingQuery}` : ''}`, { replace: true });
                return;
            }
            if (lowerZone === 'all') {
                params.delete('zone');
                const remainingQuery = params.toString();
                navigate(`/members${remainingQuery ? `?${remainingQuery}` : ''}`, { replace: true });
                return;
            }
            // If a district name was passed as zone, detect its zone
            const upper = zoneParam.toUpperCase().trim();
            const matchingMember = membersList.find(
                m => (m.district || '').toUpperCase().trim() === upper
            );
            if (matchingMember) {
                const detectedZone = getMemberZone(matchingMember.district, matchingMember.zone);
                setSelectedZone(detectedZone);
                setSelectedDistrict(upper);
                return;
            }
            setSelectedZone('ALL');
            setSelectedDistrict('ALL');
            return;
        }

        const routeZoneId = zoneRouteParam ? ZONE_SLUG_TO_ID[zoneRouteParam.toLowerCase().trim()] : undefined;
        if (routeZoneId) {
            setSelectedZone(routeZoneId);
            setSelectedDistrict(districtParam ? districtParam.toUpperCase().trim() : 'ALL');
            return;
        }

        if (districtParam) {
            const upperDist = districtParam.toUpperCase().trim();
            setSelectedDistrict(upperDist);
            const matchingMember = membersList.find(
                m => (m.district || '').toUpperCase().trim() === upperDist
            );
            if (matchingMember) {
                setSelectedZone(getMemberZone(matchingMember.district, matchingMember.zone));
            }
        } else {
            setSelectedZone('ALL');
            setSelectedDistrict('ALL');
        }
    }, [location.search, zoneRouteParam, membersList, navigate]);

    const activeZoneSeo = ZONE_SEO[selectedZone] || ZONE_SEO.ALL;

    useEffect(() => {
        const zoneSlug = ZONE_ID_TO_SLUG[selectedZone];
        const seo = ZONE_SEO[selectedZone] || ZONE_SEO.ALL;

        setPageSeo({
            title: seo.title,
            description: seo.description,
            path: zoneSlug ? `/members/${zoneSlug}` : '/members'
        });
    }, [selectedZone]);

    // Filter and search logic
    useEffect(() => {
        let results = membersList;

        // 1. Filter by Zone
        if (selectedZone !== 'ALL') {
            results = results.filter(m => getMemberZone(m.district, m.zone) === selectedZone);
        }

        // 2. Filter by District (if in sub-filter)
        if (selectedZone !== 'ALL' && selectedDistrict !== 'ALL') {
            results = results.filter(m => (m.district || '').toUpperCase().trim() === selectedDistrict);
        }

        // 3. Filter by Search Term
        if (searchTerm.trim() !== '') {
            const query = searchTerm.toLowerCase();
            results = results.filter(m =>
                (m.company && m.company.toLowerCase().includes(query)) ||
                (m.owner && m.owner.toLowerCase().includes(query)) ||
                (m.district && m.district.toLowerCase().includes(query)) ||
                (m.address && m.address.toLowerCase().includes(query)) ||
                (m.zone && m.zone.toLowerCase().includes(query))
            );
        }

        setFilteredMembers(results);
    }, [searchTerm, selectedZone, selectedDistrict, membersList]);

    const handleZoneSelect = (zoneId: string) => {
        setSelectedZone(zoneId);
        setSelectedDistrict('ALL');
        const slug = ZONE_ID_TO_SLUG[zoneId];
        navigate(slug ? `/members/${slug}` : '/members');
    };

    return (
        <div className="members-page-wrapper">
            {/* Page Header Banner */}
            <div className="members-hero">
                <div className="members-hero-inner">
                    <span className="members-hero-badge">Verified Manufacturers</span>
                    <h1>{activeZoneSeo.h1}</h1>
                    <p className="members-hero-text">
                        {activeZoneSeo.intro}
                    </p>
                </div>
            </div>

            <div className="members-content-container">
                {/* Search and Filters Section */}
                <div className="search-filter-section">
                    {/* Search Input Box */}
                    <div className="search-box-wrapper">
                        <svg className="search-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input
                            type="text"
                            placeholder="Search by company, owner name, district, or location..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="search-input"
                        />
                        {searchTerm && (
                            <button className="clear-search-btn" onClick={() => setSearchTerm('')} title="Clear search">
                                &times;
                            </button>
                        )}
                    </div>

                    {/* Zone Selector Tabs */}
                    <div className="district-tabs-wrapper">
                        <div className="district-tabs">
                            {zones.map(z => (
                                <button
                                    key={z.id}
                                    className={`district-tab-btn ${selectedZone === z.id ? 'active' : ''}`}
                                    onClick={() => handleZoneSelect(z.id)}
                                >
                                    {z.label} ({zoneCounts[z.id]})
                                </button>
                            ))}
                        </div>

                        {/* District Sub-filter when any zone is selected */}
                        {selectedZone !== 'ALL' && currentZoneDistricts.length > 1 && (
                            <div className="sub-district-wrapper">
                                <div className="sub-district-header">
                                    <div className="sub-district-title-group">
                                        <svg className="sub-district-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
                                        </svg>
                                        <span className="sub-district-title">
                                            Filter by District in {activeZoneObj?.label || `${selectedZone} Zone`}:
                                        </span>
                                    </div>
                                    {selectedDistrict !== 'ALL' && (
                                        <button
                                            type="button"
                                            className="sub-district-clear-btn"
                                            onClick={() => setSelectedDistrict('ALL')}
                                        >
                                            Show All {zoneShortName} Districts
                                        </button>
                                    )}
                                </div>
                                <div className="sub-district-pills">
                                    {currentZoneDistricts.map(dist => {
                                        const count = dist === 'ALL'
                                            ? (zoneCounts[selectedZone] || 0)
                                            : (districtCounts[dist] || 0);
                                        return (
                                            <button
                                                key={dist}
                                                type="button"
                                                className={`sub-district-btn ${selectedDistrict === dist ? 'active' : ''}`}
                                                onClick={() => setSelectedDistrict(dist)}
                                            >
                                                <span className="sub-district-name">
                                                    {dist === 'ALL' ? `All ${zoneShortName} Districts` : dist}
                                                </span>
                                                <span className="sub-district-count">{count}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Directory Results Header */}
                <div className="results-header-info">
                    <h2>
                        {selectedZone === 'ALL'
                            ? 'All Association Zones'
                            : `${activeZoneObj?.label || `${selectedZone} Zone`}${selectedDistrict !== 'ALL' ? ` — ${selectedDistrict}` : ''}`}
                        <span className="results-count-badge">{filteredMembers.length} Members</span>
                    </h2>
                    {searchTerm && (
                        <p className="search-query-indicator">
                            Showing search results for "<span>{searchTerm}</span>"
                        </p>
                    )}
                </div>

                {/* Member Grid */}
                {filteredMembers.length > 0 ? (
                    <div className="members-grid-container">
                        {filteredMembers.map(member => (
                            <div key={member.s_no} className="member-grid-card-item">
                                <MemberCard
                                    name={member.owner || "MEMBER"}
                                    zone={`${member.zone || getMemberZone(member.district)} ZONE`}
                                    company={member.company}
                                    phone={member.mobile || "N/A"}
                                    location={member.district}
                                    imageUrl={member.imageUrl || member.image || member.driveUrl || member.drive_link || member.photo}
                                />
                                <div className="member-extra-details">
                                    <div className="detail-row">
                                        <span className="detail-label">District / Location:</span>
                                        <span className="detail-value">{member.district || "N/A"}</span>
                                    </div>
                                    <div className="detail-row">
                                        <span className="detail-label">Address:</span>
                                        <span className="detail-value">{member.address || "N/A"}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="no-results-found">
                        <svg className="no-results-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10" />
                            <line x1="8" y1="12" x2="16" y2="12" />
                        </svg>
                        <h3>No Members Found</h3>
                        <p>We couldn't find any members matching your filter or search query. Try clearing your search text or selecting a different zone.</p>
                        <button className="reset-filters-btn" onClick={() => { setSearchTerm(''); setSelectedZone('ALL'); setSelectedDistrict('ALL'); navigate('/members'); }}>
                            Reset All Filters
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};
