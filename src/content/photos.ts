import heroAutumn from '../assets/hero-autumn.webp';
import heroWinter from '../assets/hero-winter.webp';
import hallOfLanguages from '../assets/found/hall-of-languages.webp';
import newhouseStudios from '../assets/found/newhouse-2-studios.webp';
import birdLibrary from '../assets/found/bird-library.webp';
import shawQuad from '../assets/found/shaw-quad.webp';
import newhouseSchool from '../assets/found/newhouse-school.webp';
import crouseCollege from '../assets/found/crouse-college.webp';
import nh3WallPhoto from '../assets/found/newhouse-3-first-amendment-wall.webp';
import nhPlazaPhoto from '../assets/found/newhouse-plaza.webp';
import nh2GerryPhoto from '../assets/found/newhouse-2-alan-gerry-center.webp';
import nh3UniversityPlacePhoto from '../assets/found/newhouse-3-university-place.webp';
import nh23CornerPhoto from '../assets/found/newhouse-2-and-3-corner.webp';
import nh3WhiteboardPhoto from '../assets/found/newhouse-3-whiteboard.webp';
import nh2WaverlyPhoto from '../assets/found/newhouse-2-waverly-entrance.webp';
import nh1CantileverPhoto from '../assets/found/newhouse-1-cantilever.webp';
import nhWalkwayPhoto from '../assets/found/newhouse-walkway.webp';
import nh3WallCrousePhoto from '../assets/found/newhouse-3-wall-and-crouse.webp';
import nh1Photo from '../assets/found/newhouse-1.webp';
import nh3WaverlyPhoto from '../assets/found/newhouse-3-waverly-entrance.webp';
import menschelPhoto from '../assets/found/menschel-media-center.webp';
import nhAutumnPhoto from '../assets/found/newhouse-autumn-lawn.webp';
import lymanPhoto from '../assets/found/lyman-hall.webp';
import carnegieSpringPhoto from '../assets/found/carnegie-library-spring.webp';
import einhornPhoto from '../assets/found/einhorn-family-walk.webp';
import carnegiePhoto from '../assets/found/carnegie-library.webp';
import springPhoto from '../assets/found/campus-early-spring.webp';
import schinePhoto from '../assets/found/schine-student-center.webp';
import sunsetWayPhoto from '../assets/found/jim-boeheim-way-sunset.webp';
import walnutGatePhoto from '../assets/found/walnut-park-gate.webp';
import quadViewPhoto from '../assets/found/shaw-quad-science-buildings.webp';
import maxwellPhoto from '../assets/found/maxwell-hall.webp';
import orangeGrovePhoto from '../assets/found/orange-grove.webp';
import simsPhoto from '../assets/found/sims-hall-ivy.webp';
import einhornPathPhoto from '../assets/found/einhorn-walk-path.webp';
import smithPhoto from '../assets/found/smith-hall.webp';
import tolleyPhoto from '../assets/found/tolley-building.webp';
import shafferGrovePhoto from '../assets/found/shaffer-art-building.webp';
import hallSunsetPhoto from '../assets/found/hall-of-languages-sunset.webp';
import holdenPhoto from '../assets/found/holden-observatory.webp';
import eggersLincolnPhoto from '../assets/found/eggers-hall-lincoln.webp';
import wallCurlyHair from '../assets/wall/curly-hair.webp';
import wallGlasses from '../assets/wall/glasses.webp';
import wallGroupFlags from '../assets/wall/group-flags.webp';
import wallGuitar from '../assets/wall/guitar.webp';
import wallLeiSmile from '../assets/wall/lei-smile.webp';
import wallMaroonHoodie from '../assets/wall/maroon-hoodie.webp';
import wallPlaid from '../assets/wall/plaid.webp';
import wallRedEnvelope from '../assets/wall/red-envelope.webp';
import wallThreeFriends from '../assets/wall/three-friends.webp';
import wallTracksuit from '../assets/wall/tracksuit.webp';
import wallTropicalBooth from '../assets/wall/tropical-booth.webp';
import wallTwoFriends from '../assets/wall/two-friends.webp';
import wallTwoPlates from '../assets/wall/two-plates.webp';
import wallTwoSmiles from '../assets/wall/two-smiles.webp';
import wallWithChild from '../assets/wall/with-child.webp';
import wallYellowJersey from '../assets/wall/yellow-jersey.webp';

export type Photo = { src: string; alt: string; position?: string };

/** Every photograph on the site, with what it shows. Credits live in assets/found/credits.json. */
export const PHOTOS = {
  autumn: { src: heroAutumn, alt: 'The Newhouse building’s curved glass front behind autumn trees', position: '60% 50%' },
  winter: { src: heroWinter, alt: 'The Newhouse building and snow-covered trees in winter', position: '60% 50%' },
  hall: { src: hallOfLanguages, alt: 'The Hall of Languages, Syracuse University’s first building', position: '50% 40%' },
  studios: { src: newhouseStudios, alt: 'The glass front of the Dick Clark Studios in Newhouse 2', position: '40% 50%' },
  bird: { src: birdLibrary, alt: 'Bird Library, Syracuse University’s main library', position: '50% 8%' },
  quad: { src: shawQuad, alt: 'Students and alumni gathered under a tent on the Shaw Quad', position: '45% 50%' },
  school: { src: newhouseSchool, alt: 'The S.I. Newhouse School of Public Communications on a summer day', position: '50% 50%' },
  crouse: { src: crouseCollege, alt: 'Crouse College’s red stone tower above the hillside', position: '50% 45%' },
  // Each photograph below appears in one place only, so no page repeats another's picture.
  'nh3-wall': { src: nh3WallPhoto, alt: 'Newhouse 3’s glass wall, engraved with the First Amendment', position: '50% 50%' },
  'nh-plaza': { src: nhPlazaPhoto, alt: 'Students in orange gathered on Newhouse Plaza', position: '50% 50%' },
  'nh2-gerry': { src: nh2GerryPhoto, alt: 'The Alan Gerry Center for Media Innovation in Newhouse 2', position: '50% 50%' },
  'nh3-university-place': { src: nh3UniversityPlacePhoto, alt: 'The University Place entrance of Newhouse 3', position: '50% 50%' },
  'nh23-corner': { src: nh23CornerPhoto, alt: 'Newhouse 2 and 3 from the corner of South Crouse and Waverly Avenues', position: '50% 50%' },
  'nh3-whiteboard': { src: nh3WhiteboardPhoto, alt: 'Students working at a glass whiteboard inside Newhouse 3', position: '50% 50%' },
  'nh2-waverly': { src: nh2WaverlyPhoto, alt: 'The Waverly Avenue entrance of Newhouse 2, home of the Dick Clark Studios', position: '50% 50%' },
  'nh1-cantilever': { src: nh1CantileverPhoto, alt: 'Newhouse 1’s concrete overhang against a blue sky', position: '50% 50%' },
  'nh-walkway': { src: nhWalkwayPhoto, alt: 'The glass walkway that links Newhouse 1 and 2', position: '50% 50%' },
  'nh3-wall-crouse': { src: nh3WallCrousePhoto, alt: 'The First Amendment wall of Newhouse 3, with Crouse College on the hill', position: '50% 50%' },
  'nh1': { src: nh1Photo, alt: 'Newhouse 1, the first building of the Newhouse School', position: '50% 50%' },
  'nh3-waverly': { src: nh3WaverlyPhoto, alt: 'The Waverly Avenue entrance of Newhouse 3', position: '50% 50%' },
  'menschel': { src: menschelPhoto, alt: 'The Menschel Media Center in Watson Hall', position: '50% 50%' },
  'nh-autumn': { src: nhAutumnPhoto, alt: 'Students crossing the lawn by the Newhouse buildings in autumn', position: '50% 50%' },
  'lyman': { src: lymanPhoto, alt: 'Lyman Hall and its central tower on a clear day', position: '50% 50%' },
  'carnegie-spring': { src: carnegieSpringPhoto, alt: 'Carnegie Library behind spring blossoms', position: '50% 50%' },
  'einhorn': { src: einhornPhoto, alt: 'The Einhorn Family Walk, with Bird Library behind it', position: '50% 50%' },
  'carnegie': { src: carnegiePhoto, alt: 'The columned front of Carnegie Library', position: '50% 50%' },
  'spring': { src: springPhoto, alt: 'Trees in early spring bloom on campus', position: '50% 50%' },
  'schine': { src: schinePhoto, alt: 'The glass and wood front of the Schine Student Center', position: '50% 50%' },
  'sunset-way': { src: sunsetWayPhoto, alt: 'Sunset over Jim Boeheim Way', position: '50% 50%' },
  'walnut-gate': { src: walnutGatePhoto, alt: 'The Walnut Park gate, leading to Lyman, Machinery and Smith Halls', position: '50% 50%' },
  'quad-view': { src: quadViewPhoto, alt: 'Sims Hall, Slocum Hall and the Center for Science and Technology from the Shaw Quad', position: '50% 50%' },
  'maxwell': { src: maxwellPhoto, alt: 'The north entrance of Maxwell Hall', position: '50% 50%' },
  'orange-grove': { src: orangeGrovePhoto, alt: 'Autumn trees in the Orange Grove', position: '50% 50%' },
  'sims': { src: simsPhoto, alt: 'Sims Hall covered in autumn ivy', position: '50% 50%' },
  'einhorn-path': { src: einhornPathPhoto, alt: 'A sunny stretch of the Einhorn Family Walk', position: '50% 50%' },
  'smith': { src: smithPhoto, alt: 'Smith Hall among the trees in October', position: '50% 50%' },
  'tolley': { src: tolleyPhoto, alt: 'The red brick Tolley Building', position: '50% 50%' },
  'shaffer-grove': { src: shafferGrovePhoto, alt: 'The Shaffer Art Building seen from the Orange Grove', position: '50% 50%' },
  'hall-sunset': { src: hallSunsetPhoto, alt: 'The Hall of Languages at sunset', position: '50% 50%' },
  'holden': { src: holdenPhoto, alt: 'Holden Observatory, the stone observatory on campus', position: '50% 50%' },
  'eggers-lincoln': { src: eggersLincolnPhoto, alt: 'The seated Lincoln statue in front of Eggers Hall', position: '50% 50%' },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof PHOTOS;

/** The photograph at the top of each module's pages. */
export const HEADER_PHOTOS: Record<string, PhotoKey> = {
  campus: 'einhorn',
  'career-hub': 'studios',
  'resource-library': 'bird',
  alumni: 'quad',
};

/** One photograph per section on Campus Resources and Career Hub. */
export const SECTION_PHOTOS: Record<string, PhotoKey> = {
  academics: 'hall',
  research: 'carnegie',
  production: 'nh2-gerry',
  international: 'spring',
  'student-life': 'schine',
  'study-away': 'sunset-way',
  explore: 'walnut-gate',
  profile: 'nh3-university-place',
  opportunities: 'nh23-corner',
  applications: 'nh3-whiteboard',
  interviews: 'nh2-waverly',
  networking: 'quad-view',
};

/** A polaroid's window: 4:5 portraits, 4:3 landscapes, 16:9 wide group shots. */
export type WallShape = 'portrait' | 'landscape' | 'wide';
export type WallPhoto = { id: string; src: string; alt: string; shape: WallShape };

export const WALL_CAPTION = 'International Food Festival, April 2025';

/**
 * The pinned photo wall behind "Find your moment." on the homepage, from NHISA's
 * International Food Festival album. The wall fills its rows in this order, so
 * shapes alternate.
 */
export const WALL_PHOTOS: WallPhoto[] = [
  { id: 'lei-smile', src: wallLeiSmile, shape: 'portrait', alt: 'A student in a pink flower lei smiling at the festival' },
  { id: 'group-flags', src: wallGroupFlags, shape: 'wide', alt: 'Seven students holding small flags at their festival table' },
  { id: 'plaid', src: wallPlaid, shape: 'portrait', alt: 'A student in a plaid shirt smiling in front of carved masks' },
  { id: 'two-friends', src: wallTwoFriends, shape: 'landscape', alt: 'Two friends in front of a curtain of fairy lights' },
  { id: 'tracksuit', src: wallTracksuit, shape: 'portrait', alt: 'A student in a black and white track jacket laughing' },
  { id: 'guitar', src: wallGuitar, shape: 'landscape', alt: 'A guest playing acoustic guitar on stage' },
  { id: 'maroon-hoodie', src: wallMaroonHoodie, shape: 'portrait', alt: 'A student in a maroon hoodie smiling' },
  { id: 'three-friends', src: wallThreeFriends, shape: 'landscape', alt: 'Three friends standing together at the festival' },
  { id: 'red-envelope', src: wallRedEnvelope, shape: 'portrait', alt: 'A student holding a red envelope at a festival table' },
  { id: 'two-plates', src: wallTwoPlates, shape: 'wide', alt: 'Two students holding plates of festival food' },
  { id: 'curly-hair', src: wallCurlyHair, shape: 'portrait', alt: 'A student with curly hair tasting food' },
  { id: 'two-smiles', src: wallTwoSmiles, shape: 'landscape', alt: 'Two friends smiling side by side' },
  { id: 'yellow-jersey', src: wallYellowJersey, shape: 'portrait', alt: 'A student in a yellow football jersey holding a plate' },
  { id: 'with-child', src: wallWithChild, shape: 'landscape', alt: 'A guest carrying a small child through the crowd' },
  { id: 'tropical-booth', src: wallTropicalBooth, shape: 'portrait', alt: 'A student smiling at a booth decorated with palm leaves' },
  { id: 'glasses', src: wallGlasses, shape: 'portrait', alt: 'A student in glasses holding a snack' },
];
