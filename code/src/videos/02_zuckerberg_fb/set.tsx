// Set assembly for 02_zuckerberg_fb: reuses grocery + downtown + adds story props
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';
import {DormDeskLaptop, CampusBanner, AdminPodium, NetworkGlobe} from './props';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (
  <>
    <Set m={d} f={f} />
    <Town tod={tod} />
    <StreetClock hours={st.clock} />
    {st.cars.map((c, i) => <Car key={i} c={c} />)}
    <DormDeskLaptop p={[0.25, 0, 5.6]} mode={st.screenMode} countText={st.countText} />
    {st.showPodium && <AdminPodium p={[-2.4, 0, 6.1]} />}
    {st.showBanners && (
      <>
        <CampusBanner p={[-3.2, 0, 5.2]} title="HARVARD" bg="#8c1d18" fg="#fdf9f6" />
        <CampusBanner p={[0.4, 0, 5.2]} title="YALE" bg="#0f4d92" fg="#fdf9f6" />
        <CampusBanner p={[3.8, 0, 5.2]} title="STANFORD" bg="#8c1515" fg="#fdf9f6" />
      </>
    )}
    {st.showGlobe && <NetworkGlobe p={[1.6, 1.5, 5.6]} spin={f * 0.03} />}
  </>
);

export const SetAfter: React.FC<P> = () => null;
