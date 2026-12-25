# ACM Qatar University Chapter - Landing Page
_Pre-requisites: CMPS350 or Equivalent coding experience_  
Repository of our landing page, a quick overview of the main benefits and features of our club.  
  
## How to contribute  

### Modify content  
- Navigate to src/app/<the page you want to modify>  
- Find `content.ts`
- Modify the desired content and make a PR
  
### Development
- `npm install`, then `npm run dev`. Before a PR: `npm run lint`, `npm test`, `npm run build`
- Refer to src/app/hero and src/app/projects for the folder organizing convention
- Do not directly commit, only make PRs
- Refer to src/app/globals.css for fonts and colors. The font files only have English letters, digits and common signs. For anything else, like é or Arabic, get the full font from Google Fonts
- Big headlines are cut to an exact width: `<Cut em={5}>TEXT</Cut>`, see src/app/cut
- Everything people press is round (`border-radius: var(--round)`), everything else has square corners
- Recommended to follow commit messages convention, but its not that big of a deal u can commit "67" and its fine

### The loading screen
- It is drawn in index.html, so that it is there before anything else has arrived
- Every line that runs into the logo is a real file and lights up when that file is here. src/app/loading decides what the page waits for. It only gives up when nothing has arrived for 10 seconds

### ACMO and the other 3D models
- There is one 3D canvas for the whole site (src/three). It loads after the page, and every section has to work without it
- A section only says where ACMO stands and what face it makes, with a list called `CUES`. The poses are explained at the top of src/three/director.js, the rest of the list at `useStation` in src/three/bridge.js
- `<Prop name="laptop" />` leaves an empty box in the layout, and the 3D model stands in it
- The models are src/three/acmo/acmo.glb and src/three/props/props.glb. You can open them in Blender
- When somebody pokes, lifts or drops ACMO, it answers with the voice of the real robot. The recordings are in src/app/acmo/voice, and each file is named after what it says: "Ow. Gently." is `ow-gently.mp3`. Make new ones on elevenlabs.io with our ACMO voice and the model Eleven v3. A line without a recording is only written

## Contributors  

- Abdelhakim Akhadkhou - Lead Developer: Design, Hero Section Implementation, Animations & Maintainer
- Mariam Shafee - Internship & Team Sections Implementation
- Subzi - Events Section Implementation
- M. Al-Ansary - Navigation, About-Us & Footer Sections Implementation  