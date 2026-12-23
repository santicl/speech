import { BrowserRouter, Route, Routes } from 'react-router-dom';
import MeetingProgram from './App';
import DiscourseSpiritualParadise from './component/ParaisoEspiritual';
import DiscourseSpiritualHealth from './component/SpiritualHealth';
import SpeechOutline from './Dis';
import NavigationButtons from './Buttons';
import DiscourseHolySpirit from './EstudioBiblicoTwo';
import DiscourseAbrahamWar from './Abraham';
import DiscourseNewCovenant from './nuevo-pacto';
import DiscourseEvacuationDrill from './evacuation';
import VideoSpeedCalculator from './component/Calculate';
import Astrolab from './component/AstroF';
import DiscourseJehovahProtectsWidows from './component/Widows';
import DiscourseConfirmationBias from './component/Sesgo';
import TrainingGuidance from './component/Predicacion-publica';
import DiscourseTiming from './component/discourse-timing';
//Prueba
function AppRoute() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DiscourseTiming />} />
        <Route path="/148" element={<TrainingGuidance />} />
        <Route path="/sesgo" element={<DiscourseConfirmationBias />} />
        <Route path="/widows" element={<DiscourseJehovahProtectsWidows />} />
        <Route path="/calculate" element={<VideoSpeedCalculator />} />
        <Route path="/astro" element={<Astrolab />} />
        <Route path="/meet" element={<MeetingProgram />} />
        <Route path="/evacuacion" element={<DiscourseEvacuationDrill />} />
        <Route path="/nuevo-pacto" element={<DiscourseNewCovenant />} />
        <Route path="/abraham" element={<DiscourseAbrahamWar />} />
        <Route path="/nehemias" element={<DiscourseHolySpirit />} />
        <Route path="/discurso" element={<DiscourseSpiritualParadise />} />
        <Route path="/gran-creador" element={<SpeechOutline />} />
        <Route path="/juda" element={<DiscourseSpiritualHealth />} />
        <Route path="*" element={<NavigationButtons />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoute;
