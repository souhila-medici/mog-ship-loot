import type { PartName, PartType } from '@/model/parts.ts';
import sharkHull from './sharkHull.png';
import coelaBow from './coelaBow.png';
import coelaBridge from './coelaBridge.png';
import coelaHull from './coelaHull.png';
import coelaStern from './coelaStern.png';
import modCoelaBow from './modCoelaBow.png';
import modCoelaBridge from './modCoelaBridge.png';
import modCoelaHull from './modCoelaHull.png';
import modCoelaStern from './modCoelaStern.png';
import modSharkBow from './modSharkBow.png';
import modSharkBridge from './modSharkBridge.png';
import modSharkHull from './modSharkHull.png';
import modSharkStern from './modSharkStern.png';
import modSyldraBow from './modSyldraBow.png';
import modSyldraBridge from './modSyldraBridge.png';
import modSyldraHull from './modSyldraHull.png';
import modSyldraStern from './modSyldraStern.png';
import modUnkiuBow from './modUnkiuBow.png';
import modUnkiuBridge from './modUnkiuBridge.png';
import modUnkiuHull from './modUnkiuHull.png';
import modUnkiuStern from './modUnkiuStern.png';
import modWhaleBow from './modWhaleBow.png';
import modWhaleBridge from './modWhaleBridge.png';
import modWhaleHull from './modWhaleHull.png';
import modWhaleStern from './modWhaleStern.png';
import sharkBow from './sharkBow.png';
import sharkBridge from './sharkBridge.png';
import sharkStern from './sharkStern.png';
import syldraBow from './syldraBow.png';
import syldraBridge from './syldraBridge.png';
import syldraHull from './syldraHull.png';
import syldraStern from './syldraStern.png';
import unkiuBow from './unkiuBow.png';
import unkiuBridge from './unkiuBridge.png';
import unkiuHull from './unkiuHull.png';
import unkiuStern from './unkiuStern.png';
import whaleBow from './whaleBow.png';
import whaleBridge from './whaleBridge.png';
import whaleHull from './whaleHull.png';
import whaleStern from './whaleStern.png';

export const imageForPart = (t: PartType, n: PartName) => {
  switch (t) {
    case 'hull':
      switch (n) {
        case 'S':
          return sharkHull;
        case 'U':
          return unkiuHull;
        case 'W':
          return whaleHull;
        case 'C':
          return coelaHull;
        case 'Y':
          return syldraHull;
        case 'S+':
          return modSharkHull;
        case 'U+':
          return modUnkiuHull;
        case 'W+':
          return modWhaleHull;
        case 'C+':
          return modCoelaHull;
        case 'Y+':
          return modSyldraHull;
      }
    case 'stern':
      switch (n) {
        case 'S':
          return sharkStern;
        case 'U':
          return unkiuStern;
        case 'W':
          return whaleStern;
        case 'C':
          return coelaStern;
        case 'Y':
          return syldraStern;
        case 'S+':
          return modSharkStern;
        case 'U+':
          return modUnkiuStern;
        case 'W+':
          return modWhaleStern;
        case 'C+':
          return modCoelaStern;
        case 'Y+':
          return modSyldraStern;
      }
    case 'bow':
      switch (n) {
        case 'S':
          return sharkBow;
        case 'U':
          return unkiuBow;
        case 'W':
          return whaleBow;
        case 'C':
          return coelaBow;
        case 'Y':
          return syldraBow;
        case 'S+':
          return modSharkBow;
        case 'U+':
          return modUnkiuBow;
        case 'W+':
          return modWhaleBow;
        case 'C+':
          return modCoelaBow;
        case 'Y+':
          return modSyldraBow;
      }
    case 'bridge':
      switch (n) {
        case 'S':
          return sharkBridge;
        case 'U':
          return unkiuBridge;
        case 'W':
          return whaleBridge;
        case 'C':
          return coelaBridge;
        case 'Y':
          return syldraBridge;
        case 'S+':
          return modSharkBridge;
        case 'U+':
          return modUnkiuBridge;
        case 'W+':
          return modWhaleBridge;
        case 'C+':
          return modCoelaBridge;
        case 'Y+':
          return modSyldraBridge;
      }
  }
};
