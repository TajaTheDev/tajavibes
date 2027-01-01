// Projects for the Mommy & Me page. Add one here when it is finished.
//
// PRIVACY RULES (this site and this repo are public):
// - Say "my co-builder". No name, nickname, face, voice, age, school or location.
// - Crop names off drawings. Export pictures as screenshots so no location data tags along.
// - No dates on this page. Projects happen when they happen.

export type TogetherProject = {
  slug: string;
  name: string;
  tagline: string;
  idea: string;
  made: string;
  realLife: string; // the true facts behind it
  learned?: string; // fill in after you finish. The note stays hidden until then.
  emoji: string;
  playable?: boolean;
};

export const togetherProjects: TogetherProject[] = [
  {
    slug: "germs-vs-white-blood-cells",
    name: "Germs vs. White Blood Cells",
    tagline: "pick a team. fight for the baby.",
    idea: "Babies put everything in their mouths, and that lets germs in. So what if you could jump inside and fight? You can be the germs or the white blood cells, and you battle for your team.",
    made: "A fighting game with one arena, two teams and two endings. If the germs win, the baby gets sick. If the white blood cells win, the baby stays healthy.",
    realLife: "White blood cells are part of your immune system. They travel in your blood, find germs and destroy them. Washing hands and toys helps because fewer germs get in to begin with.",
    emoji: "🦠",
    playable: true,
  },
];

// Ideas we might build one day. No order, no deadlines.
export const ideaJar = [
  "An ant colony you get to run",
  "A dream house, from blueprint to 3D",
  "Toy inventor cards",
  "A map of amazing buildings",
];

export const togetherBySlug = (slug: string) => togetherProjects.find((p) => p.slug === slug);
