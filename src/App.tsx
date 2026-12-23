import { useReducer, useState } from 'react'
import { SceneViewport } from './components/SceneViewport'
import { SideMenu } from './components/SideMenu'
import { usePersistentState } from './hooks/usePersistentState'
import { INITIAL_PAN, PanContext, type Pan } from './lib/pan'
import { initialTourState, sceneBackground, tourReducer, type SceneId, type TimeOfDay } from './scenes'
import { AmenitiesView } from './views/AmenitiesView'
import { BrochureView } from './views/BrochureView'
import { HomeView } from './views/HomeView'
import { GalleryView, ProjectInfoView, View360, WalkthroughView } from './views/InfoViews'
import { LocationView } from './views/LocationView'
import { InventoryView } from './views/InventoryView'

export default function App() {
  const [savedTime, setSavedTime] = usePersistentState<TimeOfDay>('greenz.timeOfDay', 'day')
  const [state, dispatch] = useReducer(tourReducer, initialTourState, (s) => ({
    ...s,
    timeOfDay: (savedTime === 'night' ? 'night' : 'day') as TimeOfDay,
  }))
  const [pan, setPan] = useState<Pan>(INITIAL_PAN)
  const { scene, timeOfDay, menuOpen } = state

  const [navTick, setNavTick] = useState(0)

  const goto = (next: SceneId) => {
    setPan(INITIAL_PAN)
    if (next === scene) setNavTick((t) => t + 1) // choosing the scene you are already in resets it (e.g. back to the inventory exterior)
    dispatch({ type: 'goto', scene: next, menuOpen: false })
  }

  const setTime = (t: TimeOfDay) => {
    dispatch({ type: 'setTimeOfDay', timeOfDay: t })
    setSavedTime(t)
  }

  return (
    <PanContext.Provider value={pan}>
      <SceneViewport
        src={sceneBackground(scene, timeOfDay)}
        label={`Hiranandani Villa, ${scene}`}
        scene={scene}
        pan={pan}
        onPanChange={setPan}
      />

      <SideMenu
        scene={scene}
        open={menuOpen}
        onOpenChange={(open) => dispatch({ type: 'setMenuOpen', open })}
        onNavigate={goto}
      />
      {scene === 'home' && <HomeView timeOfDay={timeOfDay} onTimeOfDayChange={setTime} />}
      {scene === 'location' && <LocationView />}
      {scene === 'amenities' && <AmenitiesView />}
      {scene === 'inventory' && (
        <InventoryView onOpenType={() => dispatch({ type: 'setMenuOpen', open: false })} resetSignal={navTick} />
      )}
      {scene === 'brochure' && <BrochureView onClose={() => goto('home')} />}
      {scene === 'project-info' && <ProjectInfoView />}
      {scene === 'walkthrough' && <WalkthroughView />}
      {scene === 'gallery' && <GalleryView />}
      {scene === '360' && <View360 />}
    </PanContext.Provider>
  )
}
