import {Routes,Route} from 'react-router-dom';
import Home from '../pages/Home';
import TeamDetails from '../pages/TeamDetails';
import Team from '../pages/Team';
import Live from '../pages/Live';
import PointsTable from '../pages/PointsTable';
import MatchDetails from "../pages/MatchDetails";
import Upcoming from "../pages/Upcoming";
function AppRoutes() {

    return (
<Routes>
 <Route path="/" element={<Home/>}/>
 <Route path="/team" element={<Team/>}/>
 <Route path="/live" element={<Live/>}/>
 <Route path="/points-table" element={<PointsTable/>}/>
 <Route path="/team/:teamName" element={<TeamDetails />}/>
 <Route path="/match/:id" element={<MatchDetails />} />
 <Route path="/upcoming" element={<Upcoming />} />


</Routes>


    );
}

export default AppRoutes;