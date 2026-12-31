// Weapon classes as in the game's loadout menu. The game data the catalog is made from has no
// class, so every weapon is listed here by its catalog id (the comment names them in order).
// A weapon that is missing here shows up under "other". Names: "w.class.<id>" in i18n.js.
export const CLASSES = ["ar", "smg", "lmg", "dmr", "shotgun", "mp", "pistol", "other"];

const IDS = {
  // 416-C, 552 Commando, 556XI, AK-12, AK-74M, AR33, ARX200, AUG A2, C7E, C8-SFW, Commando 9, F2, F90, G36C,
  // L85A2, M4, M762, MK17 CQB, PARA-308, R4-C, SPEAR .308, TYPE-89, V308, SC3000K, PCX-33, XK23
  ar: "37802cc864 37802cc867 37802cc868 37802cc86d 37802cc86e 37802cc871 37802cc872 37802cc873 37802cc87c 37802cc87d 37802cc880 37802cc882 37802cc883 37802cc886 37802cc890 37802cc899 37802cc89c 37802cc89f 37802cc8b0 37802cc8b6 37802cc8c3 37802cc8ce 37802cc8d1 40705ecf8b 5f8d29d7e3 65dae47344",
  // 9mm C1, 9x19VSN, AUG A3, FMG-9, K1A, M12, MP5, MP5K, MP5SD, MP7, MPX, Mx4 Storm, P10 RONI, P90, PDW9,
  // Scorpion EVO 3 A1, T-5 SMG, UMP45, Vector .45 ACP, UZK50GI, MBZ-19 (Y11S4)
  smg: "37802cc86a 37802cc86b 37802cc874 37802cc884 37802cc88d 37802cc896 37802cc8a0 37802cc8a1 37802cc8a2 37802cc8a3 37802cc8a4 37802cc8a6 37802cc8a9 37802cc8ae 37802cc8b1 37802cc8b9 37802cc8ca 37802cc8cf 37802cc8d2 53d5d2bf15 68c17c1447",
  // 6P41, ALDA 5.56, G8A1, LMG-E, M249, T-95 LSW, DP27, M249 SAW
  lmg: "37802cc869 37802cc86f 37802cc888 37802cc892 37802cc898 37802cc8cb 3cda37ba58 65e0f801fe",
  // CSRX 300, 417, AR-15.50, CAMRS, Mk 14 EBR, OTs-03, SR-25, PMR90A2
  dmr: "37802cc861 37802cc865 37802cc870 37802cc87e 37802cc8a5 37802cc8a7 37802cc8c5 64a2c711a4",
  // ACS12, BOSG.12.2, FO-12, ITA12L, ITA12S, M1014, M590A1, M870, SASG-12, SG-CQB, SIX12 SD, SIX12, SPAS-12,
  // SPAS-15, Super 90, Super Shorty, Supernova, TCSG12, GLAIVE-12
  shotgun: "37802cc86c 37802cc877 37802cc885 37802cc88b 37802cc88c 37802cc895 37802cc89b 37802cc89d 37802cc8b8 37802cc8bb 37802cc8bc 37802cc8bd 37802cc8c1 37802cc8c2 37802cc8c7 37802cc8c8 37802cc8c9 37802cc8cd 62bfaa58c5",
  // Bearing 9, C75 Auto, SMG-11, SMG-12, SPSMG9, Reaper MK2
  mp: "37802cc876 37802cc87b 37802cc8bf 37802cc8c0 37802cc8c4 614ad891f7",
  // .44 Mag Semi-Auto, 1911 TACOPS, 5.7 USG, Bailiff 410, D-50, GSH-18, Keratos .357, LFP586, M45 MEUSOC, MK1 9mm,
  // P-10C, P12, P226 MK 25, P229, P9, PMM, PRB92, Q-929, RG15, SDP 9mm, USP40, GONNE-6, .44 Vendetta, TACIT .45
  pistol: "37802cc862 37802cc863 37802cc866 37802cc87a 37802cc881 37802cc88a 37802cc88e 37802cc891 37802cc89a 37802cc89e 37802cc8a8 37802cc8aa 37802cc8ab 37802cc8ac 37802cc8ad 37802cc8b3 37802cc8b4 37802cc8b5 37802cc8b7 37802cc8ba 37802cc8d0 467e43a1cc 5dca753473 650a6221b7",
};
/** the weapon whose picture stands for the class */
export const CLASS_COVER = { ar: "37802cc8b6", smg: "37802cc8a0", lmg: "37802cc898", dmr: "37802cc865", shotgun: "37802cc89d", mp: "37802cc8bf", pistol: "37802cc881" };

const BY_ID = new Map(Object.entries(IDS).flatMap(([c, ids]) => ids.split(" ").map((id) => [id, c])));
export const classOf = (id) => BY_ID.get(id) ?? "other";
