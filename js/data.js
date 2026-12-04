/*
===============================================================================
FILE PURPOSE: Stores the pre-calculated dataset used by the static analysis pages.

SOURCE AND ROLE:
This object is an aggregated representation of the UDISE Plus 2019-20 CSV. The
original CSV has one row per district/age and separate columns for boys and girls
for each of 12 classes. The website's charts and Explorer lookup need convenient
class totals, age totals, state totals and district totals, so those summaries
were calculated in advance and placed here.

OBJECT MAP:
- totals: overall boys/girls totals and source dimensions (rows, columns, states,
  districts). These values power the summary and gender chart.
- classes: one object per class. Each object has class, boys and girls fields.
- ages: one object per age, with boys and girls totals across classes.
- states: state-level totals. The array is ordered from highest total downward,
  which is why analysis.js can take the first ten entries for its top-states chart.
- stateClass: an object whose property name is a state name and whose value is an
  array of 12 class records. Explorer uses it to calculate a state/class lookup.
- districts: compact rows with state, district, boys and girls values; Explorer
  turns each row into a named object before filtering and sorting.

The large object below is data, not executable calculation logic. Do not casually
edit individual figures: they should remain consistent with the source CSV and
with the summaries used in the charts and tables.
===============================================================================
*/
// Aggregated from enrolment_age_2019_20.csv (UDISE Plus, 2019-20).
// Built with pandas: total_boys = sum of class_1..12_boys, total_girls likewise.
// The object is intentionally split into named groups so each page can read only the summary it needs.
const enrolmentData = {
  // Overall totals and dataset dimensions. boys + girls gives the total recorded enrolment.
  "totals":   {
      "boys": 130082625,
      "girls": 120889058,
      "rows": 14660,
      "columns": 30,
      "states": 37,
      "districts": 733
  },
  // Array of 12 objects; each object stores the boys and girls totals for one class number.
  "classes":   [
      {
          "class": 1,
          "boys": 13070849,
          "girls": 12007213
      },
      {
          "class": 2,
          "boys": 12803741,
          "girls": 11813977
      },
      {
          "class": 3,
          "boys": 12653131,
          "girls": 11651163
      },
      {
          "class": 4,
          "boys": 12426793,
          "girls": 11489153
      },
      {
          "class": 5,
          "boys": 12297235,
          "girls": 11473448
      },
      {
          "class": 6,
          "boys": 11247385,
          "girls": 10565574
      },
      {
          "class": 7,
          "boys": 11100061,
          "girls": 10424590
      },
      {
          "class": 8,
          "boys": 11080125,
          "girls": 10455652
      },
      {
          "class": 9,
          "boys": 10499475,
          "girls": 9526165
      },
      {
          "class": 10,
          "boys": 9572881,
          "girls": 8865912
      },
      {
          "class": 11,
          "boys": 6776920,
          "girls": 6475386
      },
      {
          "class": 12,
          "boys": 6554029,
          "girls": 6140825
      }
  ],
  // Array grouped by age; each object stores the totals across all classes for that age.
  "ages":   [
      {
          "age": 4,
          "boys": 364242,
          "girls": 333180
      },
      {
          "age": 5,
          "boys": 3472393,
          "girls": 3252249
      },
      {
          "age": 6,
          "boys": 10974161,
          "girls": 10273073
      },
      {
          "age": 7,
          "boys": 12139959,
          "girls": 11232604
      },
      {
          "age": 8,
          "boys": 12166939,
          "girls": 11214029
      },
      {
          "age": 9,
          "boys": 12374633,
          "girls": 11469737
      },
      {
          "age": 10,
          "boys": 12136781,
          "girls": 11283044
      },
      {
          "age": 11,
          "boys": 10974941,
          "girls": 10269916
      },
      {
          "age": 12,
          "boys": 11326840,
          "girls": 10603048
      },
      {
          "age": 13,
          "boys": 11194271,
          "girls": 10486149
      },
      {
          "age": 14,
          "boys": 9882348,
          "girls": 9103568
      },
      {
          "age": 15,
          "boys": 8715059,
          "girls": 8050191
      },
      {
          "age": 16,
          "boys": 6733442,
          "girls": 6385869
      },
      {
          "age": 17,
          "boys": 4748204,
          "girls": 4425740
      },
      {
          "age": 18,
          "boys": 1926068,
          "girls": 1733387
      },
      {
          "age": 19,
          "boys": 610327,
          "girls": 509605
      },
      {
          "age": 20,
          "boys": 198918,
          "girls": 156435
      },
      {
          "age": 21,
          "boys": 68954,
          "girls": 52523
      },
      {
          "age": 22,
          "boys": 33299,
          "girls": 25931
      },
      {
          "age": 23,
          "boys": 40846,
          "girls": 28780
      }
  ],
  // State/UT totals, sorted from larger to smaller overall enrolment for the top-states chart.
  "states":   [
      {
          "name": "Uttar Pradesh",
          "boys": 23728791,
          "girls": 21633268
      },
      {
          "name": "Bihar",
          "boys": 12425349,
          "girls": 12250141
      },
      {
          "name": "Maharashtra",
          "boys": 11787642,
          "girls": 10386983
      },
      {
          "name": "West Bengal",
          "boys": 8350438,
          "girls": 8641531
      },
      {
          "name": "Rajasthan",
          "boys": 9028384,
          "girls": 7747284
      },
      {
          "name": "Madhya Pradesh",
          "boys": 8270580,
          "girls": 7509517
      },
      {
          "name": "Tamilnadu",
          "boys": 6131968,
          "girls": 5925855
      },
      {
          "name": "Karnataka",
          "boys": 5934128,
          "girls": 5610757
      },
      {
          "name": "Gujarat",
          "boys": 6171324,
          "girls": 5310283
      },
      {
          "name": "Andhra Pradesh",
          "boys": 4213250,
          "girls": 3923683
      },
      {
          "name": "Odisha",
          "boys": 3954567,
          "girls": 3732327
      },
      {
          "name": "Jharkhand",
          "boys": 3797131,
          "girls": 3692006
      },
      {
          "name": "Assam",
          "boys": 3464618,
          "girls": 3551280
      },
      {
          "name": "Telangana",
          "boys": 3416412,
          "girls": 3249063
      },
      {
          "name": "Kerala",
          "boys": 2968760,
          "girls": 2873851
      },
      {
          "name": "Chhattisgarh",
          "boys": 2845800,
          "girls": 2831403
      },
      {
          "name": "Haryana",
          "boys": 3108003,
          "girls": 2545989
      },
      {
          "name": "Punjab",
          "boys": 2962873,
          "girls": 2512992
      },
      {
          "name": "Delhi",
          "boys": 2208945,
          "girls": 1971672
      },
      {
          "name": "Uttarakhand",
          "boys": 1231501,
          "girls": 1108369
      },
      {
          "name": "Jammu & Kashmir",
          "boys": 1157325,
          "girls": 1049971
      },
      {
          "name": "Himachal Pradesh",
          "boys": 710693,
          "girls": 648776
      },
      {
          "name": "Meghalaya",
          "boys": 461193,
          "girls": 485510
      },
      {
          "name": "Tripura",
          "boys": 354671,
          "girls": 348461
      },
      {
          "name": "Manipur",
          "boys": 327820,
          "girls": 316443
      },
      {
          "name": "Nagaland",
          "boys": 187949,
          "girls": 185718
      },
      {
          "name": "Arunachal Pradesh",
          "boys": 159460,
          "girls": 163335
      },
      {
          "name": "Goa",
          "boys": 145417,
          "girls": 136801
      },
      {
          "name": "Mizoram",
          "boys": 137068,
          "girls": 133030
      },
      {
          "name": "Puducherry",
          "boys": 122315,
          "girls": 117953
      },
      {
          "name": "Chandigarh",
          "boys": 127811,
          "girls": 110478
      },
      {
          "name": "Sikkim",
          "boys": 61535,
          "girls": 61115
      },
      {
          "name": "Dadra & Nagar Haveli",
          "boys": 44645,
          "girls": 40536
      },
      {
          "name": "Andaman & Nicobar Islands",
          "boys": 34280,
          "girls": 33847
      },
      {
          "name": "Ladakh",
          "boys": 22978,
          "girls": 23917
      },
      {
          "name": "Daman & Diu",
          "boys": 21296,
          "girls": 19209
      },
      {
          "name": "Lakshadweep",
          "boys": 5705,
          "girls": 5704
      }
  ],
  // Compact district records: [state name, district name, boys total, girls total]. Explorer maps these positions to named fields.
  "districts":   [
      [
          "Andaman & Nicobar Islands",
          "Andamans",
          22021,
          21682
      ],
      [
          "Andaman & Nicobar Islands",
          "Middle And North Andamans",
          9274,
          9200
      ],
      [
          "Andaman & Nicobar Islands",
          "Nicobars",
          2985,
          2965
      ],
      [
          "Andhra Pradesh",
          "Anantapur",
          354095,
          319751
      ],
      [
          "Andhra Pradesh",
          "Chittoor",
          345678,
          316495
      ],
      [
          "Andhra Pradesh",
          "East Godavari",
          422038,
          412177
      ],
      [
          "Andhra Pradesh",
          "Guntur",
          412011,
          377923
      ],
      [
          "Andhra Pradesh",
          "Kadapa",
          256713,
          237169
      ],
      [
          "Andhra Pradesh",
          "Krishna",
          363238,
          339685
      ],
      [
          "Andhra Pradesh",
          "Kurnool",
          413764,
          367466
      ],
      [
          "Andhra Pradesh",
          "Nellore",
          235184,
          220748
      ],
      [
          "Andhra Pradesh",
          "Prakasam",
          282292,
          262572
      ],
      [
          "Andhra Pradesh",
          "Srikakulam",
          223012,
          210919
      ],
      [
          "Andhra Pradesh",
          "Visakhapatnam",
          409938,
          380581
      ],
      [
          "Andhra Pradesh",
          "Vizianagaram",
          182535,
          174769
      ],
      [
          "Andhra Pradesh",
          "West Godavari",
          312752,
          303428
      ],
      [
          "Arunachal Pradesh",
          "Anjaw",
          1689,
          2017
      ],
      [
          "Arunachal Pradesh",
          "Capital Complex Itanagar",
          18240,
          20237
      ],
      [
          "Arunachal Pradesh",
          "Changlang",
          16831,
          16497
      ],
      [
          "Arunachal Pradesh",
          "Dibang Valley",
          503,
          547
      ],
      [
          "Arunachal Pradesh",
          "East Kameng",
          6769,
          6816
      ],
      [
          "Arunachal Pradesh",
          "East Siang",
          10869,
          10974
      ],
      [
          "Arunachal Pradesh",
          "Kamle",
          2911,
          2568
      ],
      [
          "Arunachal Pradesh",
          "Kra Dadi",
          4697,
          5239
      ],
      [
          "Arunachal Pradesh",
          "Kurung Kumey",
          2967,
          3400
      ],
      [
          "Arunachal Pradesh",
          "Lepa Rada",
          2139,
          2020
      ],
      [
          "Arunachal Pradesh",
          "Lohit",
          5464,
          6016
      ],
      [
          "Arunachal Pradesh",
          "Longding",
          8088,
          7949
      ],
      [
          "Arunachal Pradesh",
          "Lower Dibang Valley",
          6573,
          6319
      ],
      [
          "Arunachal Pradesh",
          "Lower Siang",
          2694,
          2704
      ],
      [
          "Arunachal Pradesh",
          "Lower Subansiri",
          6537,
          6250
      ],
      [
          "Arunachal Pradesh",
          "Namsai",
          10324,
          9554
      ],
      [
          "Arunachal Pradesh",
          "Pakke Kessang",
          1336,
          1465
      ],
      [
          "Arunachal Pradesh",
          "Papum Pare",
          9003,
          8217
      ],
      [
          "Arunachal Pradesh",
          "Shi Yomi",
          1183,
          1324
      ],
      [
          "Arunachal Pradesh",
          "Siang",
          3605,
          3237
      ],
      [
          "Arunachal Pradesh",
          "Tawang",
          3016,
          4221
      ],
      [
          "Arunachal Pradesh",
          "Tirap",
          6219,
          5832
      ],
      [
          "Arunachal Pradesh",
          "Upper Siang",
          4353,
          4107
      ],
      [
          "Arunachal Pradesh",
          "Upper Subansiri",
          8952,
          11026
      ],
      [
          "Arunachal Pradesh",
          "West Kameng",
          8112,
          8670
      ],
      [
          "Arunachal Pradesh",
          "West Siang",
          6386,
          6129
      ],
      [
          "Assam",
          "Baksa",
          92676,
          96012
      ],
      [
          "Assam",
          "Barpeta",
          214886,
          221817
      ],
      [
          "Assam",
          "Biswanath",
          78819,
          79580
      ],
      [
          "Assam",
          "Bongaigaon",
          89736,
          91907
      ],
      [
          "Assam",
          "Cachar",
          189038,
          187873
      ],
      [
          "Assam",
          "Charaideo",
          43109,
          43269
      ],
      [
          "Assam",
          "Chirang",
          58963,
          58730
      ],
      [
          "Assam",
          "Darrang",
          108028,
          114657
      ],
      [
          "Assam",
          "Dhemaji",
          86684,
          88190
      ],
      [
          "Assam",
          "Dhubri",
          225367,
          227891
      ],
      [
          "Assam",
          "Dibrugarh",
          121913,
          121864
      ],
      [
          "Assam",
          "Dima Hasao",
          22969,
          23043
      ],
      [
          "Assam",
          "Goalpara",
          129556,
          135760
      ],
      [
          "Assam",
          "Golaghat",
          104704,
          104372
      ],
      [
          "Assam",
          "Hailakandi",
          79751,
          81408
      ],
      [
          "Assam",
          "Hojai",
          94173,
          102785
      ],
      [
          "Assam",
          "Jorhat",
          81973,
          79268
      ],
      [
          "Assam",
          "Kamrup-Metro",
          124512,
          122736
      ],
      [
          "Assam",
          "Kamrup-Rural",
          153867,
          157827
      ],
      [
          "Assam",
          "Karbi Anglong",
          78158,
          78399
      ],
      [
          "Assam",
          "Karimganj",
          152151,
          155875
      ],
      [
          "Assam",
          "Kokrajhar",
          110777,
          110104
      ],
      [
          "Assam",
          "Lakhimpur",
          128462,
          130048
      ],
      [
          "Assam",
          "Majuli",
          22932,
          21332
      ],
      [
          "Assam",
          "Morigaon",
          104187,
          115101
      ],
      [
          "Assam",
          "Nagaon",
          207963,
          229275
      ],
      [
          "Assam",
          "Nalbari",
          80147,
          81796
      ],
      [
          "Assam",
          "Sibsagar",
          63293,
          61938
      ],
      [
          "Assam",
          "Sonitpur",
          114272,
          118415
      ],
      [
          "Assam",
          "South Salmara-Mankachar",
          60042,
          65605
      ],
      [
          "Assam",
          "Tinsukia",
          127550,
          125984
      ],
      [
          "Assam",
          "Udalguri",
          78030,
          81774
      ],
      [
          "Assam",
          "West Karbi Anglong",
          35930,
          36645
      ],
      [
          "Bihar",
          "Araria",
          348760,
          344567
      ],
      [
          "Bihar",
          "Arwal",
          101164,
          96480
      ],
      [
          "Bihar",
          "Aurangabad (Bihar)",
          307190,
          319217
      ],
      [
          "Bihar",
          "Banka",
          235799,
          230217
      ],
      [
          "Bihar",
          "Begusarai",
          386745,
          390319
      ],
      [
          "Bihar",
          "Bhagalpur",
          363349,
          356811
      ],
      [
          "Bihar",
          "Bhojpur",
          314310,
          300156
      ],
      [
          "Bihar",
          "Buxar",
          200446,
          196071
      ],
      [
          "Bihar",
          "Darbhanga",
          444387,
          439271
      ],
      [
          "Bihar",
          "Gaya",
          506919,
          500632
      ],
      [
          "Bihar",
          "Gopalganj",
          288092,
          309588
      ],
      [
          "Bihar",
          "Jamui",
          240127,
          222539
      ],
      [
          "Bihar",
          "Jehanabad",
          114021,
          114611
      ],
      [
          "Bihar",
          "Kaimur (Bhabua)",
          191874,
          198447
      ],
      [
          "Bihar",
          "Katihar",
          363006,
          373124
      ],
      [
          "Bihar",
          "Khagaria",
          212370,
          206839
      ],
      [
          "Bihar",
          "Kishanganj",
          197575,
          218413
      ],
      [
          "Bihar",
          "Lakhisarai",
          135466,
          126377
      ],
      [
          "Bihar",
          "Madhepura",
          263468,
          240956
      ],
      [
          "Bihar",
          "Madhubani",
          542323,
          532677
      ],
      [
          "Bihar",
          "Munger",
          156073,
          149119
      ],
      [
          "Bihar",
          "Muzaffarpur",
          584130,
          577573
      ],
      [
          "Bihar",
          "Nalanda",
          357737,
          330245
      ],
      [
          "Bihar",
          "Nawada",
          297981,
          282843
      ],
      [
          "Bihar",
          "Pashchim Champaran",
          476193,
          460784
      ],
      [
          "Bihar",
          "Patna",
          605367,
          582855
      ],
      [
          "Bihar",
          "Purba Champaran",
          640746,
          627645
      ],
      [
          "Bihar",
          "Purnia",
          420659,
          409028
      ],
      [
          "Bihar",
          "Rohtas",
          346387,
          340797
      ],
      [
          "Bihar",
          "Saharsa",
          275727,
          243121
      ],
      [
          "Bihar",
          "Samastipur",
          458196,
          478531
      ],
      [
          "Bihar",
          "Saran",
          465247,
          471799
      ],
      [
          "Bihar",
          "Sheikhpura",
          88171,
          80500
      ],
      [
          "Bihar",
          "Sheohar",
          81312,
          81101
      ],
      [
          "Bihar",
          "Sitamarhi",
          418536,
          417311
      ],
      [
          "Bihar",
          "Siwan",
          354723,
          372754
      ],
      [
          "Bihar",
          "Supaul",
          275180,
          263645
      ],
      [
          "Bihar",
          "Vaishali",
          365593,
          363178
      ],
      [
          "Chandigarh",
          "Chandigarh",
          127811,
          110478
      ],
      [
          "Chhattisgarh",
          "Balod",
          75761,
          77816
      ],
      [
          "Chhattisgarh",
          "Balodabazar",
          160065,
          163700
      ],
      [
          "Chhattisgarh",
          "Balrampur",
          88869,
          87344
      ],
      [
          "Chhattisgarh",
          "Baster",
          85355,
          84289
      ],
      [
          "Chhattisgarh",
          "Bemetara",
          96631,
          99369
      ],
      [
          "Chhattisgarh",
          "Bijapur",
          30778,
          24584
      ],
      [
          "Chhattisgarh",
          "Bilaspur",
          243707,
          239792
      ],
      [
          "Chhattisgarh",
          "Dantewada",
          30020,
          26936
      ],
      [
          "Chhattisgarh",
          "Dhamtari",
          79133,
          81919
      ],
      [
          "Chhattisgarh",
          "Durg",
          166737,
          165877
      ],
      [
          "Chhattisgarh",
          "Gariaband",
          61979,
          62322
      ],
      [
          "Chhattisgarh",
          "Janjgir - Champa",
          193477,
          189540
      ],
      [
          "Chhattisgarh",
          "Jashpur",
          93129,
          93670
      ],
      [
          "Chhattisgarh",
          "Kanker",
          75601,
          75400
      ],
      [
          "Chhattisgarh",
          "Kawardha",
          102225,
          101943
      ],
      [
          "Chhattisgarh",
          "Kondagaon",
          64211,
          65384
      ],
      [
          "Chhattisgarh",
          "Korba",
          126164,
          126732
      ],
      [
          "Chhattisgarh",
          "Koriya",
          70109,
          69757
      ],
      [
          "Chhattisgarh",
          "Mahasamund",
          111076,
          111661
      ],
      [
          "Chhattisgarh",
          "Mungeli",
          95228,
          93422
      ],
      [
          "Chhattisgarh",
          "Narayanpur",
          17394,
          15175
      ],
      [
          "Chhattisgarh",
          "Raigarh",
          150736,
          149769
      ],
      [
          "Chhattisgarh",
          "Raipur",
          248174,
          245543
      ],
      [
          "Chhattisgarh",
          "Rajnandgaon",
          166495,
          171543
      ],
      [
          "Chhattisgarh",
          "Sukma",
          26426,
          22317
      ],
      [
          "Chhattisgarh",
          "Surajpur",
          92497,
          92620
      ],
      [
          "Chhattisgarh",
          "Surguja",
          93823,
          92979
      ],
      [
          "Dadra & Nagar Haveli",
          "Dadra And Nagar Haveli(Ut)",
          44645,
          40536
      ],
      [
          "Daman & Diu",
          "Daman",
          16744,
          14548
      ],
      [
          "Daman & Diu",
          "Diu",
          4552,
          4661
      ],
      [
          "Delhi",
          "Central",
          60071,
          52143
      ],
      [
          "Delhi",
          "East",
          232045,
          209243
      ],
      [
          "Delhi",
          "New Delhi",
          43608,
          40406
      ],
      [
          "Delhi",
          "North",
          93198,
          90777
      ],
      [
          "Delhi",
          "North East",
          294811,
          277433
      ],
      [
          "Delhi",
          "North West A",
          196222,
          176911
      ],
      [
          "Delhi",
          "North West B",
          290201,
          247360
      ],
      [
          "Delhi",
          "South",
          134257,
          122183
      ],
      [
          "Delhi",
          "South East",
          206377,
          189549
      ],
      [
          "Delhi",
          "South West A",
          109487,
          91365
      ],
      [
          "Delhi",
          "South West B",
          205512,
          168091
      ],
      [
          "Delhi",
          "West A",
          104183,
          93276
      ],
      [
          "Delhi",
          "West B",
          238973,
          212935
      ],
      [
          "Goa",
          "North Goa",
          64789,
          60104
      ],
      [
          "Goa",
          "South Goa",
          80628,
          76697
      ],
      [
          "Gujarat",
          "Ahmedabad",
          707946,
          603731
      ],
      [
          "Gujarat",
          "Amreli",
          125899,
          106419
      ],
      [
          "Gujarat",
          "Anand",
          205913,
          176750
      ],
      [
          "Gujarat",
          "Aravalli",
          109793,
          97736
      ],
      [
          "Gujarat",
          "Banas Kantha",
          372812,
          307491
      ],
      [
          "Gujarat",
          "Bharuch",
          147544,
          134934
      ],
      [
          "Gujarat",
          "Bhavnagar",
          237018,
          208652
      ],
      [
          "Gujarat",
          "Botad",
          72028,
          58017
      ],
      [
          "Gujarat",
          "Chhotaudepur",
          86818,
          82157
      ],
      [
          "Gujarat",
          "Devbhoomi Dwarka",
          68154,
          60696
      ],
      [
          "Gujarat",
          "Dohad",
          257622,
          242284
      ],
      [
          "Gujarat",
          "Gandhinagar",
          187082,
          146731
      ],
      [
          "Gujarat",
          "Gir Somnath",
          115521,
          102908
      ],
      [
          "Gujarat",
          "Jamnagar",
          131252,
          114020
      ],
      [
          "Gujarat",
          "Junagadh",
          132477,
          113213
      ],
      [
          "Gujarat",
          "Kachchh",
          229168,
          199080
      ],
      [
          "Gujarat",
          "Kheda",
          200333,
          170081
      ],
      [
          "Gujarat",
          "Mahesana",
          201500,
          164352
      ],
      [
          "Gujarat",
          "Mahisagar",
          102874,
          94569
      ],
      [
          "Gujarat",
          "Morbi",
          109436,
          90487
      ],
      [
          "Gujarat",
          "Narmada",
          52450,
          49807
      ],
      [
          "Gujarat",
          "Navsari",
          111062,
          104104
      ],
      [
          "Gujarat",
          "Panch Mahals",
          171995,
          155574
      ],
      [
          "Gujarat",
          "Patan",
          138816,
          114779
      ],
      [
          "Gujarat",
          "Porbandar",
          47477,
          44354
      ],
      [
          "Gujarat",
          "Rajkot",
          320933,
          257767
      ],
      [
          "Gujarat",
          "Sabar Kantha",
          150610,
          133203
      ],
      [
          "Gujarat",
          "Surat",
          664659,
          542849
      ],
      [
          "Gujarat",
          "Surendranagar",
          152476,
          128741
      ],
      [
          "Gujarat",
          "Tapi",
          64579,
          64377
      ],
      [
          "Gujarat",
          "The Dangs",
          31475,
          30916
      ],
      [
          "Gujarat",
          "Vadodara",
          291851,
          250694
      ],
      [
          "Gujarat",
          "Valsad",
          171751,
          158810
      ],
      [
          "Haryana",
          "Ambala",
          119809,
          100933
      ],
      [
          "Haryana",
          "Bhiwani",
          127786,
          109542
      ],
      [
          "Haryana",
          "Charkhi Dadri",
          51555,
          42613
      ],
      [
          "Haryana",
          "Faridabad",
          291768,
          236462
      ],
      [
          "Haryana",
          "Fatehabad",
          106013,
          90992
      ],
      [
          "Haryana",
          "Gurugram",
          236742,
          192667
      ],
      [
          "Haryana",
          "Hisar",
          193131,
          165813
      ],
      [
          "Haryana",
          "Jhajjar",
          114082,
          88883
      ],
      [
          "Haryana",
          "Jind",
          140371,
          121512
      ],
      [
          "Haryana",
          "Kaithal",
          125922,
          106432
      ],
      [
          "Haryana",
          "Karnal",
          176425,
          145344
      ],
      [
          "Haryana",
          "Kurukshetra",
          110656,
          89310
      ],
      [
          "Haryana",
          "Mahendragarh",
          105538,
          80226
      ],
      [
          "Haryana",
          "Nuh",
          149559,
          109195
      ],
      [
          "Haryana",
          "Palwal",
          151845,
          120922
      ],
      [
          "Haryana",
          "Panchkula",
          69381,
          59673
      ],
      [
          "Haryana",
          "Panipat",
          157245,
          129125
      ],
      [
          "Haryana",
          "Rewari",
          114737,
          89152
      ],
      [
          "Haryana",
          "Rohtak",
          117168,
          96847
      ],
      [
          "Haryana",
          "Sirsa",
          136295,
          118764
      ],
      [
          "Haryana",
          "Sonipat",
          182481,
          143661
      ],
      [
          "Haryana",
          "Yamunanagar",
          129494,
          107921
      ],
      [
          "Himachal Pradesh",
          "Bilaspur (H.P.)",
          36570,
          33260
      ],
      [
          "Himachal Pradesh",
          "Chamba",
          58708,
          55900
      ],
      [
          "Himachal Pradesh",
          "Hamirpur (H.P.)",
          46172,
          40378
      ],
      [
          "Himachal Pradesh",
          "Kangra",
          146513,
          129618
      ],
      [
          "Himachal Pradesh",
          "Kinnaur",
          6244,
          6251
      ],
      [
          "Himachal Pradesh",
          "Kullu",
          45426,
          44455
      ],
      [
          "Himachal Pradesh",
          "Lahul & Spiti",
          1945,
          2017
      ],
      [
          "Himachal Pradesh",
          "Mandi",
          94090,
          88625
      ],
      [
          "Himachal Pradesh",
          "Shimla",
          80557,
          75204
      ],
      [
          "Himachal Pradesh",
          "Sirmaur",
          62007,
          57910
      ],
      [
          "Himachal Pradesh",
          "Solan",
          76918,
          66942
      ],
      [
          "Himachal Pradesh",
          "Una",
          55543,
          48216
      ],
      [
          "Jammu & Kashmir",
          "Anantnag",
          73374,
          70227
      ],
      [
          "Jammu & Kashmir",
          "Badgam",
          57444,
          55261
      ],
      [
          "Jammu & Kashmir",
          "Bandipora",
          32388,
          30644
      ],
      [
          "Jammu & Kashmir",
          "Baramula",
          85115,
          82444
      ],
      [
          "Jammu & Kashmir",
          "Doda",
          49963,
          45885
      ],
      [
          "Jammu & Kashmir",
          "Ganderbal",
          25174,
          24260
      ],
      [
          "Jammu & Kashmir",
          "Jammu",
          166058,
          136814
      ],
      [
          "Jammu & Kashmir",
          "Kathua",
          71642,
          59638
      ],
      [
          "Jammu & Kashmir",
          "Kishtwar",
          26448,
          23510
      ],
      [
          "Jammu & Kashmir",
          "Kulgam",
          35800,
          35336
      ],
      [
          "Jammu & Kashmir",
          "Kupwara",
          78754,
          71575
      ],
      [
          "Jammu & Kashmir",
          "Pulwama",
          39232,
          38743
      ],
      [
          "Jammu & Kashmir",
          "Punch",
          61428,
          55908
      ],
      [
          "Jammu & Kashmir",
          "Rajauri",
          80936,
          71098
      ],
      [
          "Jammu & Kashmir",
          "Ramban",
          37808,
          34285
      ],
      [
          "Jammu & Kashmir",
          "Reasi",
          38950,
          34799
      ],
      [
          "Jammu & Kashmir",
          "Samba",
          35132,
          28789
      ],
      [
          "Jammu & Kashmir",
          "Shopian",
          24326,
          23343
      ],
      [
          "Jammu & Kashmir",
          "Srinagar",
          72101,
          70259
      ],
      [
          "Jammu & Kashmir",
          "Udhampur",
          65252,
          57153
      ],
      [
          "Jharkhand",
          "Bokaro",
          213625,
          196866
      ],
      [
          "Jharkhand",
          "Chatra",
          129464,
          132301
      ],
      [
          "Jharkhand",
          "Deoghar",
          184147,
          170175
      ],
      [
          "Jharkhand",
          "Dhanbad",
          274648,
          254542
      ],
      [
          "Jharkhand",
          "Dumka",
          142394,
          138160
      ],
      [
          "Jharkhand",
          "Garhwa",
          153027,
          154661
      ],
      [
          "Jharkhand",
          "Giridih",
          311821,
          303473
      ],
      [
          "Jharkhand",
          "Godda",
          154283,
          149175
      ],
      [
          "Jharkhand",
          "Gumla",
          117320,
          119560
      ],
      [
          "Jharkhand",
          "Hazaribag",
          214278,
          210075
      ],
      [
          "Jharkhand",
          "Jamtara",
          76414,
          74726
      ],
      [
          "Jharkhand",
          "Khunti",
          57142,
          57774
      ],
      [
          "Jharkhand",
          "Kodarma",
          92198,
          90458
      ],
      [
          "Jharkhand",
          "Latehar",
          89917,
          90211
      ],
      [
          "Jharkhand",
          "Lohardaga",
          53225,
          57798
      ],
      [
          "Jharkhand",
          "Pakaur",
          95679,
          96316
      ],
      [
          "Jharkhand",
          "Palamu",
          267621,
          260516
      ],
      [
          "Jharkhand",
          "Pashchimi Singhbhum",
          169060,
          164677
      ],
      [
          "Jharkhand",
          "Purbi Singhbhum",
          235210,
          218843
      ],
      [
          "Jharkhand",
          "Ramgarh",
          99641,
          99848
      ],
      [
          "Jharkhand",
          "Ranchi",
          360319,
          347626
      ],
      [
          "Jharkhand",
          "Sahibganj",
          137357,
          137658
      ],
      [
          "Jharkhand",
          "Saraikela-Kharsawan",
          105433,
          102335
      ],
      [
          "Jharkhand",
          "Simdega",
          62908,
          64232
      ],
      [
          "Karnataka",
          "Bagalkot",
          220618,
          205617
      ],
      [
          "Karnataka",
          "Ballari",
          304180,
          286139
      ],
      [
          "Karnataka",
          "Belagavi",
          217632,
          208930
      ],
      [
          "Karnataka",
          "Belagavi Chikkodi",
          286152,
          262140
      ],
      [
          "Karnataka",
          "Bengaluru Rural",
          89860,
          84886
      ],
      [
          "Karnataka",
          "Bengaluru U North",
          401774,
          381321
      ],
      [
          "Karnataka",
          "Bengaluru U South",
          611784,
          576526
      ],
      [
          "Karnataka",
          "Bidar",
          175330,
          165182
      ],
      [
          "Karnataka",
          "Chamarajanagara",
          70619,
          68886
      ],
      [
          "Karnataka",
          "Chikkaballapura",
          100442,
          96255
      ],
      [
          "Karnataka",
          "Chikkamangaluru",
          82303,
          79426
      ],
      [
          "Karnataka",
          "Chitradurga",
          142357,
          134919
      ],
      [
          "Karnataka",
          "Dakshina Kannada",
          193736,
          181536
      ],
      [
          "Karnataka",
          "Davanagere",
          149447,
          145319
      ],
      [
          "Karnataka",
          "Dharwad",
          194568,
          183481
      ],
      [
          "Karnataka",
          "Gadag",
          104631,
          101155
      ],
      [
          "Karnataka",
          "Hassan",
          124685,
          124266
      ],
      [
          "Karnataka",
          "Haveri",
          152016,
          148471
      ],
      [
          "Karnataka",
          "Kalburgi",
          295108,
          272130
      ],
      [
          "Karnataka",
          "Kodagu",
          42684,
          41954
      ],
      [
          "Karnataka",
          "Kolar",
          128679,
          123490
      ],
      [
          "Karnataka",
          "Koppal",
          157729,
          149006
      ],
      [
          "Karnataka",
          "Mandya",
          125696,
          119609
      ],
      [
          "Karnataka",
          "Mysuru",
          251774,
          246390
      ],
      [
          "Karnataka",
          "Raichur",
          219259,
          202770
      ],
      [
          "Karnataka",
          "Ramanagara",
          79656,
          78400
      ],
      [
          "Karnataka",
          "Shivamogga",
          150011,
          146878
      ],
      [
          "Karnataka",
          "Tumakuru",
          140896,
          129865
      ],
      [
          "Karnataka",
          "Tumakuru Madhugiri",
          75506,
          72060
      ],
      [
          "Karnataka",
          "Udupi",
          97215,
          91561
      ],
      [
          "Karnataka",
          "Uttara Kannada",
          57545,
          57842
      ],
      [
          "Karnataka",
          "Uttara Kannada Sirsi",
          62459,
          61497
      ],
      [
          "Karnataka",
          "Vijayapura",
          288469,
          258792
      ],
      [
          "Karnataka",
          "Yadagiri",
          139308,
          124058
      ],
      [
          "Kerala",
          "Alappuzha",
          159608,
          152688
      ],
      [
          "Kerala",
          "Ernakulam",
          270194,
          260814
      ],
      [
          "Kerala",
          "Idukki",
          85630,
          81006
      ],
      [
          "Kerala",
          "Kannur",
          236567,
          227845
      ],
      [
          "Kerala",
          "Kasaragod",
          133234,
          125899
      ],
      [
          "Kerala",
          "Kollam",
          214230,
          205944
      ],
      [
          "Kerala",
          "Kottayam",
          153485,
          150268
      ],
      [
          "Kerala",
          "Kozhikode",
          286411,
          277476
      ],
      [
          "Kerala",
          "Malappuram",
          484124,
          475107
      ],
      [
          "Kerala",
          "Palakkad",
          251858,
          246247
      ],
      [
          "Kerala",
          "Pathanamthitta",
          85426,
          82023
      ],
      [
          "Kerala",
          "Thiruvananthapuram",
          265689,
          258261
      ],
      [
          "Kerala",
          "Thrissur",
          264513,
          254336
      ],
      [
          "Kerala",
          "Wayanad",
          77791,
          75937
      ],
      [
          "Ladakh",
          "Kargil",
          12818,
          13742
      ],
      [
          "Ladakh",
          "Leh (Ladakh)",
          10160,
          10175
      ],
      [
          "Lakshadweep",
          "Lakshadweep",
          5705,
          5704
      ],
      [
          "Madhya Pradesh",
          "Agar Malwa",
          66301,
          56015
      ],
      [
          "Madhya Pradesh",
          "Alirajpur",
          94517,
          78915
      ],
      [
          "Madhya Pradesh",
          "Anuppur",
          75257,
          73334
      ],
      [
          "Madhya Pradesh",
          "Ashoknagar",
          97161,
          86460
      ],
      [
          "Madhya Pradesh",
          "Balaghat",
          164477,
          168465
      ],
      [
          "Madhya Pradesh",
          "Barwani",
          139739,
          122775
      ],
      [
          "Madhya Pradesh",
          "Betul",
          158140,
          154234
      ],
      [
          "Madhya Pradesh",
          "Bhind",
          164784,
          134987
      ],
      [
          "Madhya Pradesh",
          "Bhopal",
          300671,
          277671
      ],
      [
          "Madhya Pradesh",
          "Burhanpur",
          81344,
          70718
      ],
      [
          "Madhya Pradesh",
          "Chhatarpur",
          237481,
          206111
      ],
      [
          "Madhya Pradesh",
          "Chhindwara",
          207086,
          201910
      ],
      [
          "Madhya Pradesh",
          "Damoh",
          148657,
          137640
      ],
      [
          "Madhya Pradesh",
          "Datia",
          86034,
          71404
      ],
      [
          "Madhya Pradesh",
          "Dewas",
          177017,
          160069
      ],
      [
          "Madhya Pradesh",
          "Dhar",
          250919,
          228344
      ],
      [
          "Madhya Pradesh",
          "Dindori",
          81285,
          79580
      ],
      [
          "Madhya Pradesh",
          "Guna",
          152750,
          131430
      ],
      [
          "Madhya Pradesh",
          "Gwalior",
          252447,
          200308
      ],
      [
          "Madhya Pradesh",
          "Harda",
          61617,
          56032
      ],
      [
          "Madhya Pradesh",
          "Hoshangabad",
          129080,
          121713
      ],
      [
          "Madhya Pradesh",
          "Indore",
          432692,
          410887
      ],
      [
          "Madhya Pradesh",
          "Jabalpur",
          236162,
          224929
      ],
      [
          "Madhya Pradesh",
          "Jhabua",
          156464,
          127920
      ],
      [
          "Madhya Pradesh",
          "Katni",
          142726,
          135584
      ],
      [
          "Madhya Pradesh",
          "Khandwa",
          146275,
          137511
      ],
      [
          "Madhya Pradesh",
          "Khargone",
          196328,
          181947
      ],
      [
          "Madhya Pradesh",
          "Mandla",
          109107,
          107972
      ],
      [
          "Madhya Pradesh",
          "Mandsaur",
          144914,
          127929
      ],
      [
          "Madhya Pradesh",
          "Morena",
          246186,
          194401
      ],
      [
          "Madhya Pradesh",
          "Narsimhapur",
          111888,
          102596
      ],
      [
          "Madhya Pradesh",
          "Neemuch",
          80151,
          72025
      ],
      [
          "Madhya Pradesh",
          "Niwari",
          47220,
          40609
      ],
      [
          "Madhya Pradesh",
          "Panna",
          124247,
          114426
      ],
      [
          "Madhya Pradesh",
          "Raisen",
          146942,
          138236
      ],
      [
          "Madhya Pradesh",
          "Rajgarh",
          177137,
          156801
      ],
      [
          "Madhya Pradesh",
          "Ratlam",
          159631,
          144883
      ],
      [
          "Madhya Pradesh",
          "Rewa",
          267213,
          243284
      ],
      [
          "Madhya Pradesh",
          "Sagar",
          276118,
          261431
      ],
      [
          "Madhya Pradesh",
          "Satna",
          247053,
          229791
      ],
      [
          "Madhya Pradesh",
          "Sehore",
          160166,
          144213
      ],
      [
          "Madhya Pradesh",
          "Seoni",
          133964,
          132918
      ],
      [
          "Madhya Pradesh",
          "Shahdol",
          113933,
          112922
      ],
      [
          "Madhya Pradesh",
          "Shajapur",
          106105,
          94731
      ],
      [
          "Madhya Pradesh",
          "Sheopur",
          84618,
          72439
      ],
      [
          "Madhya Pradesh",
          "Shivpuri",
          212076,
          175904
      ],
      [
          "Madhya Pradesh",
          "Sidhi",
          144010,
          134630
      ],
      [
          "Madhya Pradesh",
          "Singrauli",
          155654,
          141225
      ],
      [
          "Madhya Pradesh",
          "Tikamgarh",
          136476,
          118453
      ],
      [
          "Madhya Pradesh",
          "Ujjain",
          208211,
          186370
      ],
      [
          "Madhya Pradesh",
          "Umaria",
          71153,
          69463
      ],
      [
          "Madhya Pradesh",
          "Vidisha",
          168996,
          154972
      ],
      [
          "Maharashtra",
          "Ahmadnagar",
          495595,
          410438
      ],
      [
          "Maharashtra",
          "Akola",
          179986,
          163879
      ],
      [
          "Maharashtra",
          "Amravati",
          258715,
          242613
      ],
      [
          "Maharashtra",
          "Aurangabad (Maharashtra)",
          523041,
          437362
      ],
      [
          "Maharashtra",
          "Bhandara",
          106898,
          100404
      ],
      [
          "Maharashtra",
          "Bid",
          326412,
          265196
      ],
      [
          "Maharashtra",
          "Buldana",
          280823,
          238030
      ],
      [
          "Maharashtra",
          "Chandrapur",
          196200,
          184113
      ],
      [
          "Maharashtra",
          "Dhule",
          244217,
          207783
      ],
      [
          "Maharashtra",
          "Gadchiroli",
          97163,
          92708
      ],
      [
          "Maharashtra",
          "Gondiya",
          120806,
          114897
      ],
      [
          "Maharashtra",
          "Hingoli",
          125690,
          113969
      ],
      [
          "Maharashtra",
          "Jalgaon",
          471710,
          391495
      ],
      [
          "Maharashtra",
          "Jalna",
          239223,
          203944
      ],
      [
          "Maharashtra",
          "Kolhapur",
          371351,
          313644
      ],
      [
          "Maharashtra",
          "Latur",
          299356,
          250878
      ],
      [
          "Maharashtra",
          "Mumbai (Suburban)",
          378300,
          349025
      ],
      [
          "Maharashtra",
          "Mumbai Ii",
          656035,
          585697
      ],
      [
          "Maharashtra",
          "Nagpur",
          454048,
          418670
      ],
      [
          "Maharashtra",
          "Nanded",
          363330,
          331791
      ],
      [
          "Maharashtra",
          "Nandurbar",
          180569,
          165079
      ],
      [
          "Maharashtra",
          "Nashik",
          693564,
          613458
      ],
      [
          "Maharashtra",
          "Osmanabad",
          153070,
          136193
      ],
      [
          "Maharashtra",
          "Palghar",
          423669,
          379289
      ],
      [
          "Maharashtra",
          "Parbhani",
          220078,
          190319
      ],
      [
          "Maharashtra",
          "Pune",
          1089663,
          946144
      ],
      [
          "Maharashtra",
          "Raigarh (Maharashtra)",
          273042,
          248456
      ],
      [
          "Maharashtra",
          "Ratnagiri",
          124059,
          118242
      ],
      [
          "Maharashtra",
          "Sangli",
          268495,
          232068
      ],
      [
          "Maharashtra",
          "Satara",
          261779,
          232810
      ],
      [
          "Maharashtra",
          "Sindhudurg",
          59603,
          55529
      ],
      [
          "Maharashtra",
          "Solapur",
          459786,
          397365
      ],
      [
          "Maharashtra",
          "Thane",
          878389,
          791952
      ],
      [
          "Maharashtra",
          "Wardha",
          110528,
          103096
      ],
      [
          "Maharashtra",
          "Washim",
          134615,
          114417
      ],
      [
          "Maharashtra",
          "Yavatmal",
          267834,
          246030
      ],
      [
          "Manipur",
          "Bishnupur",
          24240,
          22982
      ],
      [
          "Manipur",
          "Chandel",
          9144,
          8711
      ],
      [
          "Manipur",
          "Churachandpur",
          36412,
          35762
      ],
      [
          "Manipur",
          "Imphal East",
          49846,
          47528
      ],
      [
          "Manipur",
          "Imphal West",
          60086,
          59313
      ],
      [
          "Manipur",
          "Jiribam",
          6181,
          6009
      ],
      [
          "Manipur",
          "Kakching",
          14948,
          14025
      ],
      [
          "Manipur",
          "Kamjong",
          3620,
          3387
      ],
      [
          "Manipur",
          "Kangpokpi",
          24302,
          23181
      ],
      [
          "Manipur",
          "Noney",
          6500,
          5973
      ],
      [
          "Manipur",
          "Pherzawl",
          3417,
          3379
      ],
      [
          "Manipur",
          "Senapati",
          21122,
          19987
      ],
      [
          "Manipur",
          "Tamenglong",
          10524,
          10367
      ],
      [
          "Manipur",
          "Tengnoupal",
          6177,
          6121
      ],
      [
          "Manipur",
          "Thoubal",
          35381,
          34514
      ],
      [
          "Manipur",
          "Ukhrul",
          15920,
          15204
      ],
      [
          "Meghalaya",
          "East Garo Hills",
          23444,
          23801
      ],
      [
          "Meghalaya",
          "East Jaintia Hills",
          19658,
          21576
      ],
      [
          "Meghalaya",
          "East Khasi Hills",
          115711,
          123132
      ],
      [
          "Meghalaya",
          "North Garo Hills",
          27828,
          29193
      ],
      [
          "Meghalaya",
          "Ri Bhoi",
          43606,
          44976
      ],
      [
          "Meghalaya",
          "South Garo Hills",
          23087,
          22688
      ],
      [
          "Meghalaya",
          "South West Garo Hills",
          20986,
          20412
      ],
      [
          "Meghalaya",
          "South West Khasi Hills",
          20297,
          20526
      ],
      [
          "Meghalaya",
          "West Garo Hills",
          77312,
          81227
      ],
      [
          "Meghalaya",
          "West Jaintia Hills",
          40088,
          46612
      ],
      [
          "Meghalaya",
          "West Khasi Hills",
          49176,
          51367
      ],
      [
          "Mizoram",
          "Aizawl",
          47511,
          47763
      ],
      [
          "Mizoram",
          "Champhai",
          15310,
          15367
      ],
      [
          "Mizoram",
          "Kolasib",
          10949,
          10634
      ],
      [
          "Mizoram",
          "Lawngtlai",
          17881,
          15224
      ],
      [
          "Mizoram",
          "Lunglei",
          19960,
          19157
      ],
      [
          "Mizoram",
          "Mamit",
          10483,
          10177
      ],
      [
          "Mizoram",
          "Saiha",
          7372,
          7347
      ],
      [
          "Mizoram",
          "Serchhip",
          7602,
          7361
      ],
      [
          "Nagaland",
          "Dimapur",
          63237,
          62093
      ],
      [
          "Nagaland",
          "Kiphire",
          6977,
          6881
      ],
      [
          "Nagaland",
          "Kohima",
          26708,
          26510
      ],
      [
          "Nagaland",
          "Longleng",
          4266,
          4268
      ],
      [
          "Nagaland",
          "Mokokchung",
          11483,
          11098
      ],
      [
          "Nagaland",
          "Mon",
          21394,
          21805
      ],
      [
          "Nagaland",
          "Peren",
          9201,
          8838
      ],
      [
          "Nagaland",
          "Phek",
          11432,
          11189
      ],
      [
          "Nagaland",
          "Tuensang",
          16242,
          15991
      ],
      [
          "Nagaland",
          "Wokha",
          7089,
          6975
      ],
      [
          "Nagaland",
          "Zunheboto",
          9920,
          10070
      ],
      [
          "Odisha",
          "Angul",
          116209,
          107697
      ],
      [
          "Odisha",
          "Balasore",
          218894,
          213961
      ],
      [
          "Odisha",
          "Baragarh",
          119038,
          116384
      ],
      [
          "Odisha",
          "Bhadrak",
          141704,
          136702
      ],
      [
          "Odisha",
          "Bolangir",
          166635,
          156387
      ],
      [
          "Odisha",
          "Boudh",
          42697,
          42721
      ],
      [
          "Odisha",
          "Cuttack",
          203386,
          189491
      ],
      [
          "Odisha",
          "Deogarh",
          28229,
          26205
      ],
      [
          "Odisha",
          "Dhenkanal",
          108235,
          98367
      ],
      [
          "Odisha",
          "Gajapati",
          60429,
          56935
      ],
      [
          "Odisha",
          "Ganjam",
          316012,
          292864
      ],
      [
          "Odisha",
          "Jagatsinghpur",
          92715,
          88331
      ],
      [
          "Odisha",
          "Jajpur",
          176345,
          165219
      ],
      [
          "Odisha",
          "Jharsuguda",
          49060,
          48702
      ],
      [
          "Odisha",
          "Kalahandi",
          155066,
          144396
      ],
      [
          "Odisha",
          "Kandhamal",
          80876,
          80297
      ],
      [
          "Odisha",
          "Kendrapara",
          126872,
          121451
      ],
      [
          "Odisha",
          "Keonjhar",
          179759,
          175324
      ],
      [
          "Odisha",
          "Khurdha",
          240952,
          213409
      ],
      [
          "Odisha",
          "Koraput",
          144969,
          133494
      ],
      [
          "Odisha",
          "Malkangiri",
          72116,
          64888
      ],
      [
          "Odisha",
          "Mayurbhanj",
          248278,
          243458
      ],
      [
          "Odisha",
          "Nabarangpur",
          134346,
          126786
      ],
      [
          "Odisha",
          "Nayagarh",
          83742,
          72486
      ],
      [
          "Odisha",
          "Nuapada",
          70600,
          66398
      ],
      [
          "Odisha",
          "Puri",
          139519,
          129214
      ],
      [
          "Odisha",
          "Rayagada",
          99978,
          92298
      ],
      [
          "Odisha",
          "Sambalpur",
          94338,
          88725
      ],
      [
          "Odisha",
          "Sonepur",
          55610,
          53750
      ],
      [
          "Odisha",
          "Sundergarh",
          187958,
          185987
      ],
      [
          "Puducherry",
          "Karaikal",
          19289,
          18975
      ],
      [
          "Puducherry",
          "Mahe",
          5341,
          5108
      ],
      [
          "Puducherry",
          "Pondicherry",
          93495,
          89698
      ],
      [
          "Puducherry",
          "Yanam",
          4190,
          4172
      ],
      [
          "Punjab",
          "Amritsar",
          277299,
          229222
      ],
      [
          "Punjab",
          "Barnala",
          60448,
          51300
      ],
      [
          "Punjab",
          "Bathinda",
          142318,
          122161
      ],
      [
          "Punjab",
          "Faridkot",
          64489,
          55372
      ],
      [
          "Punjab",
          "Fatehgarh Sahib",
          57504,
          48520
      ],
      [
          "Punjab",
          "Fazilka",
          114808,
          96565
      ],
      [
          "Punjab",
          "Firozpur",
          101630,
          86652
      ],
      [
          "Punjab",
          "Gurdaspur",
          173251,
          142345
      ],
      [
          "Punjab",
          "Hoshiarpur",
          157749,
          136393
      ],
      [
          "Punjab",
          "Jalandhar",
          224108,
          197839
      ],
      [
          "Punjab",
          "Kapurthala",
          84359,
          72977
      ],
      [
          "Punjab",
          "Ludhiana",
          427127,
          366660
      ],
      [
          "Punjab",
          "Mansa",
          81167,
          67171
      ],
      [
          "Punjab",
          "Moga",
          98614,
          86428
      ],
      [
          "Punjab",
          "Mohali",
          117107,
          97069
      ],
      [
          "Punjab",
          "Muktsar",
          91766,
          77676
      ],
      [
          "Punjab",
          "Nawanshahr",
          58523,
          51770
      ],
      [
          "Punjab",
          "Pathankot",
          70911,
          58277
      ],
      [
          "Punjab",
          "Patiala",
          205204,
          170823
      ],
      [
          "Punjab",
          "Rupnagar",
          68333,
          58560
      ],
      [
          "Punjab",
          "Sangrur",
          166062,
          141489
      ],
      [
          "Punjab",
          "Taran Taran",
          120096,
          97723
      ],
      [
          "Rajasthan",
          "Ajmer",
          324652,
          285952
      ],
      [
          "Rajasthan",
          "Alwar",
          498649,
          420839
      ],
      [
          "Rajasthan",
          "Banswara",
          258569,
          237333
      ],
      [
          "Rajasthan",
          "Baran",
          151093,
          133746
      ],
      [
          "Rajasthan",
          "Barmer",
          394521,
          319901
      ],
      [
          "Rajasthan",
          "Bharatpur",
          348234,
          289658
      ],
      [
          "Rajasthan",
          "Bhilwara",
          278469,
          251964
      ],
      [
          "Rajasthan",
          "Bikaner",
          329274,
          283037
      ],
      [
          "Rajasthan",
          "Bundi",
          133235,
          116371
      ],
      [
          "Rajasthan",
          "Chittaurgarh",
          162551,
          147144
      ],
      [
          "Rajasthan",
          "Churu",
          276674,
          241096
      ],
      [
          "Rajasthan",
          "Dausa",
          221929,
          197735
      ],
      [
          "Rajasthan",
          "Dhaulpur",
          198510,
          168192
      ],
      [
          "Rajasthan",
          "Dungarpur",
          193778,
          183702
      ],
      [
          "Rajasthan",
          "Ganganagar",
          219040,
          192666
      ],
      [
          "Rajasthan",
          "Hanumangarh",
          202954,
          178608
      ],
      [
          "Rajasthan",
          "Jaipur",
          942278,
          804882
      ],
      [
          "Rajasthan",
          "Jaisalmer",
          105935,
          76394
      ],
      [
          "Rajasthan",
          "Jalor",
          249590,
          202695
      ],
      [
          "Rajasthan",
          "Jhalawar",
          171799,
          148315
      ],
      [
          "Rajasthan",
          "Jhunjhunu",
          264725,
          216423
      ],
      [
          "Rajasthan",
          "Jodhpur",
          522519,
          430666
      ],
      [
          "Rajasthan",
          "Karauli",
          200998,
          173571
      ],
      [
          "Rajasthan",
          "Kota",
          244433,
          201418
      ],
      [
          "Rajasthan",
          "Nagaur",
          430557,
          375373
      ],
      [
          "Rajasthan",
          "Pali",
          242917,
          209364
      ],
      [
          "Rajasthan",
          "Pratapgarh (Raj.)",
          116367,
          107319
      ],
      [
          "Rajasthan",
          "Rajsamand",
          139087,
          124475
      ],
      [
          "Rajasthan",
          "Sawai Madhopur",
          174184,
          147672
      ],
      [
          "Rajasthan",
          "Sikar",
          354264,
          289606
      ],
      [
          "Rajasthan",
          "Sirohi",
          133056,
          104217
      ],
      [
          "Rajasthan",
          "Tonk",
          167047,
          150458
      ],
      [
          "Rajasthan",
          "Udaipur",
          376496,
          336492
      ],
      [
          "Sikkim",
          "East Sikkim",
          28575,
          28477
      ],
      [
          "Sikkim",
          "North Sikkim",
          3435,
          3538
      ],
      [
          "Sikkim",
          "South Sikkim",
          15151,
          14753
      ],
      [
          "Sikkim",
          "West Sikkim",
          14374,
          14347
      ],
      [
          "Tamilnadu",
          "Ariyalur",
          65839,
          61464
      ],
      [
          "Tamilnadu",
          "Chennai",
          352791,
          352149
      ],
      [
          "Tamilnadu",
          "Coimbatore",
          285149,
          279394
      ],
      [
          "Tamilnadu",
          "Cuddalore",
          228163,
          207656
      ],
      [
          "Tamilnadu",
          "Dharmapuri",
          137625,
          125761
      ],
      [
          "Tamilnadu",
          "Dindigul",
          170925,
          164671
      ],
      [
          "Tamilnadu",
          "Erode",
          167595,
          162185
      ],
      [
          "Tamilnadu",
          "Kancheepuram",
          407908,
          395391
      ],
      [
          "Tamilnadu",
          "Kanniyakumari",
          151223,
          149592
      ],
      [
          "Tamilnadu",
          "Karur",
          81575,
          78477
      ],
      [
          "Tamilnadu",
          "Krishnagiri",
          179775,
          168380
      ],
      [
          "Tamilnadu",
          "Madurai",
          264177,
          252409
      ],
      [
          "Tamilnadu",
          "Nagapattinam",
          129898,
          128926
      ],
      [
          "Tamilnadu",
          "Namakkal",
          137670,
          126246
      ],
      [
          "Tamilnadu",
          "Perambalur",
          53185,
          47908
      ],
      [
          "Tamilnadu",
          "Pudukkottai",
          143691,
          142062
      ],
      [
          "Tamilnadu",
          "Ramanathapuram",
          108462,
          107388
      ],
      [
          "Tamilnadu",
          "Salem",
          289679,
          272690
      ],
      [
          "Tamilnadu",
          "Sivagangai",
          115226,
          114150
      ],
      [
          "Tamilnadu",
          "Thanjavur",
          199414,
          195905
      ],
      [
          "Tamilnadu",
          "The Nilgiris",
          53885,
          53056
      ],
      [
          "Tamilnadu",
          "Theni",
          101169,
          95958
      ],
      [
          "Tamilnadu",
          "Thoothukkudi",
          144995,
          145169
      ],
      [
          "Tamilnadu",
          "Tiruchirappalli",
          234326,
          227845
      ],
      [
          "Tamilnadu",
          "Tirunelveli",
          273740,
          271564
      ],
      [
          "Tamilnadu",
          "Tiruppur",
          206187,
          200578
      ],
      [
          "Tamilnadu",
          "Tiruvallur",
          371238,
          353059
      ],
      [
          "Tamilnadu",
          "Tiruvannamalai",
          203199,
          193462
      ],
      [
          "Tamilnadu",
          "Tiruvarur",
          95447,
          96883
      ],
      [
          "Tamilnadu",
          "Vellore",
          325639,
          318598
      ],
      [
          "Tamilnadu",
          "Villupuram",
          291407,
          276505
      ],
      [
          "Tamilnadu",
          "Virudhunagar",
          160766,
          160374
      ],
      [
          "Telangana",
          "Adilabad",
          74236,
          71809
      ],
      [
          "Telangana",
          "Bhadradri",
          84210,
          85613
      ],
      [
          "Telangana",
          "Hyderabad",
          499770,
          491906
      ],
      [
          "Telangana",
          "Jagtial",
          76692,
          74183
      ],
      [
          "Telangana",
          "Jangaon",
          39165,
          39308
      ],
      [
          "Telangana",
          "Jayashankar",
          22800,
          23625
      ],
      [
          "Telangana",
          "Jogulamba",
          57239,
          54524
      ],
      [
          "Telangana",
          "Kamareddy",
          81222,
          79112
      ],
      [
          "Telangana",
          "Karimnagar",
          91063,
          82978
      ],
      [
          "Telangana",
          "Khammam",
          113777,
          108404
      ],
      [
          "Telangana",
          "Komaram Bheem",
          47974,
          48577
      ],
      [
          "Telangana",
          "Mahabubabad",
          54740,
          52197
      ],
      [
          "Telangana",
          "Mahabubnagar",
          85167,
          81772
      ],
      [
          "Telangana",
          "Mancherial",
          63116,
          59940
      ],
      [
          "Telangana",
          "Medak",
          66430,
          65190
      ],
      [
          "Telangana",
          "Medchal",
          348555,
          311340
      ],
      [
          "Telangana",
          "Mulugu",
          22142,
          20318
      ],
      [
          "Telangana",
          "Nagarkurnool",
          66097,
          66164
      ],
      [
          "Telangana",
          "Nalgonda",
          132155,
          124662
      ],
      [
          "Telangana",
          "Narayanapet",
          50539,
          52369
      ],
      [
          "Telangana",
          "Nirmal",
          64182,
          64047
      ],
      [
          "Telangana",
          "Nizamabad",
          151611,
          142134
      ],
      [
          "Telangana",
          "Peddapalli",
          50042,
          50115
      ],
      [
          "Telangana",
          "Rajanna",
          38062,
          40649
      ],
      [
          "Telangana",
          "Rangareddy",
          375300,
          332932
      ],
      [
          "Telangana",
          "Sangareddy",
          147461,
          140548
      ],
      [
          "Telangana",
          "Siddipet",
          85694,
          83181
      ],
      [
          "Telangana",
          "Suryapet",
          78723,
          74434
      ],
      [
          "Telangana",
          "Vikarabad",
          82110,
          80266
      ],
      [
          "Telangana",
          "Wanaparthy",
          52665,
          49180
      ],
      [
          "Telangana",
          "Warangal Rural",
          46632,
          42624
      ],
      [
          "Telangana",
          "Warangal Urban",
          109063,
          99749
      ],
      [
          "Telangana",
          "Yadadri",
          57778,
          55213
      ],
      [
          "Tripura",
          "Dhalai",
          42358,
          41447
      ],
      [
          "Tripura",
          "Gomati",
          42126,
          40937
      ],
      [
          "Tripura",
          "Khowai",
          29175,
          28434
      ],
      [
          "Tripura",
          "North Tripura",
          41574,
          41745
      ],
      [
          "Tripura",
          "Sepahijala",
          46045,
          45079
      ],
      [
          "Tripura",
          "South Tripura",
          42221,
          41126
      ],
      [
          "Tripura",
          "Unakoti",
          28087,
          28651
      ],
      [
          "Tripura",
          "West Tripura",
          83085,
          81042
      ],
      [
          "Uttar Pradesh",
          "Agra",
          522649,
          463681
      ],
      [
          "Uttar Pradesh",
          "Aligarh",
          462840,
          369820
      ],
      [
          "Uttar Pradesh",
          "Allahabad",
          630930,
          595332
      ],
      [
          "Uttar Pradesh",
          "Ambedkar Nagar",
          318709,
          324967
      ],
      [
          "Uttar Pradesh",
          "Amethi - Csm Nagar",
          192706,
          184763
      ],
      [
          "Uttar Pradesh",
          "Auraiya",
          161629,
          148586
      ],
      [
          "Uttar Pradesh",
          "Azamgarh",
          567375,
          568736
      ],
      [
          "Uttar Pradesh",
          "Baghpat",
          124573,
          101302
      ],
      [
          "Uttar Pradesh",
          "Bahraich",
          422395,
          361027
      ],
      [
          "Uttar Pradesh",
          "Ballia",
          378619,
          363741
      ],
      [
          "Uttar Pradesh",
          "Balrampur",
          223825,
          194882
      ],
      [
          "Uttar Pradesh",
          "Banda",
          211590,
          192047
      ],
      [
          "Uttar Pradesh",
          "Barabanki",
          377830,
          352943
      ],
      [
          "Uttar Pradesh",
          "Bareilly",
          487891,
          414934
      ],
      [
          "Uttar Pradesh",
          "Basti",
          267346,
          269152
      ],
      [
          "Uttar Pradesh",
          "Bhadoi",
          217052,
          202892
      ],
      [
          "Uttar Pradesh",
          "Bijnor",
          394418,
          375503
      ],
      [
          "Uttar Pradesh",
          "Budaun",
          371007,
          306368
      ],
      [
          "Uttar Pradesh",
          "Bulandshahr",
          378699,
          325218
      ],
      [
          "Uttar Pradesh",
          "Chandauli",
          268458,
          245980
      ],
      [
          "Uttar Pradesh",
          "Chitrakoot",
          133436,
          122722
      ],
      [
          "Uttar Pradesh",
          "Deoria",
          355854,
          356401
      ],
      [
          "Uttar Pradesh",
          "Etah",
          257974,
          218697
      ],
      [
          "Uttar Pradesh",
          "Etawah",
          184859,
          165688
      ],
      [
          "Uttar Pradesh",
          "Faizabad",
          312019,
          294226
      ],
      [
          "Uttar Pradesh",
          "Farrukhabad",
          224307,
          213998
      ],
      [
          "Uttar Pradesh",
          "Fatehpur",
          292260,
          274504
      ],
      [
          "Uttar Pradesh",
          "Firozabad",
          332102,
          281882
      ],
      [
          "Uttar Pradesh",
          "Gautam Buddha Nagar",
          280439,
          232612
      ],
      [
          "Uttar Pradesh",
          "Ghaziabad",
          329115,
          291218
      ],
      [
          "Uttar Pradesh",
          "Ghazipur",
          569233,
          521403
      ],
      [
          "Uttar Pradesh",
          "Gonda",
          427186,
          388966
      ],
      [
          "Uttar Pradesh",
          "Gorakhpur",
          500853,
          482522
      ],
      [
          "Uttar Pradesh",
          "Hamirpur (U.P.)",
          134323,
          119731
      ],
      [
          "Uttar Pradesh",
          "Hapur (Panchsheel Nagar)",
          126608,
          109237
      ],
      [
          "Uttar Pradesh",
          "Hardoi",
          489866,
          415703
      ],
      [
          "Uttar Pradesh",
          "Hathras",
          206093,
          169394
      ],
      [
          "Uttar Pradesh",
          "Jalaun",
          183876,
          167899
      ],
      [
          "Uttar Pradesh",
          "Jaunpur",
          600824,
          581064
      ],
      [
          "Uttar Pradesh",
          "Jhansi",
          228063,
          198809
      ],
      [
          "Uttar Pradesh",
          "Jyotiba Phule Nagar (AMROHA)",
          244241,
          223214
      ],
      [
          "Uttar Pradesh",
          "Kannauj",
          214880,
          196817
      ],
      [
          "Uttar Pradesh",
          "Kanpur Dehat",
          174864,
          161726
      ],
      [
          "Uttar Pradesh",
          "Kanpur Nagar",
          426088,
          382403
      ],
      [
          "Uttar Pradesh",
          "Kanshiram Nagar",
          193457,
          169868
      ],
      [
          "Uttar Pradesh",
          "Kaushambi",
          202752,
          188140
      ],
      [
          "Uttar Pradesh",
          "Kheri",
          512443,
          445714
      ],
      [
          "Uttar Pradesh",
          "Kushinagar",
          429756,
          434807
      ],
      [
          "Uttar Pradesh",
          "Lalitpur",
          173724,
          153351
      ],
      [
          "Uttar Pradesh",
          "Lucknow",
          544662,
          488557
      ],
      [
          "Uttar Pradesh",
          "Maharajganj",
          325836,
          313990
      ],
      [
          "Uttar Pradesh",
          "Mahoba",
          104739,
          96248
      ],
      [
          "Uttar Pradesh",
          "Mainpuri",
          248274,
          217193
      ],
      [
          "Uttar Pradesh",
          "Mathura",
          281629,
          234280
      ],
      [
          "Uttar Pradesh",
          "Mau",
          277600,
          281059
      ],
      [
          "Uttar Pradesh",
          "Meerut",
          364985,
          305816
      ],
      [
          "Uttar Pradesh",
          "Mirzapur",
          338244,
          315574
      ],
      [
          "Uttar Pradesh",
          "Moradabad",
          420097,
          391291
      ],
      [
          "Uttar Pradesh",
          "Muzaffarnagar",
          314423,
          268403
      ],
      [
          "Uttar Pradesh",
          "Pilibhit",
          226685,
          192474
      ],
      [
          "Uttar Pradesh",
          "Pratapgarh",
          367297,
          370365
      ],
      [
          "Uttar Pradesh",
          "Rae Bareli",
          271249,
          262062
      ],
      [
          "Uttar Pradesh",
          "Rampur",
          251547,
          235228
      ],
      [
          "Uttar Pradesh",
          "Saharanpur",
          362492,
          333219
      ],
      [
          "Uttar Pradesh",
          "Sambhal (Bhim Nagar)",
          266885,
          233480
      ],
      [
          "Uttar Pradesh",
          "Sant Kabir Nagar",
          208275,
          207629
      ],
      [
          "Uttar Pradesh",
          "Shahjahanpur",
          391255,
          329788
      ],
      [
          "Uttar Pradesh",
          "Shamli (Prabudh Nagar)",
          127432,
          107024
      ],
      [
          "Uttar Pradesh",
          "Shrawasti",
          142663,
          110745
      ],
      [
          "Uttar Pradesh",
          "Siddharthnagar",
          301397,
          285234
      ],
      [
          "Uttar Pradesh",
          "Sitapur",
          527953,
          474851
      ],
      [
          "Uttar Pradesh",
          "Sonbhadra",
          248460,
          232491
      ],
      [
          "Uttar Pradesh",
          "Sultanpur",
          309528,
          298671
      ],
      [
          "Uttar Pradesh",
          "Unnao",
          305165,
          287632
      ],
      [
          "Uttar Pradesh",
          "Varanasi",
          477983,
          435374
      ],
      [
          "Uttarakhand",
          "Almora",
          57399,
          55581
      ],
      [
          "Uttarakhand",
          "Bageshwar",
          26980,
          25841
      ],
      [
          "Uttarakhand",
          "Chamoli",
          42115,
          39439
      ],
      [
          "Uttarakhand",
          "Champawat",
          30146,
          27891
      ],
      [
          "Uttarakhand",
          "Dehradun",
          232844,
          203239
      ],
      [
          "Uttarakhand",
          "Hardwar",
          242931,
          212694
      ],
      [
          "Uttarakhand",
          "Nainital",
          120496,
          107960
      ],
      [
          "Uttarakhand",
          "Pauri",
          65720,
          60120
      ],
      [
          "Uttarakhand",
          "Pithoragarh",
          52316,
          45309
      ],
      [
          "Uttarakhand",
          "Rudraprayag",
          26823,
          25075
      ],
      [
          "Uttarakhand",
          "Tehri Garhwal",
          64732,
          62037
      ],
      [
          "Uttarakhand",
          "Udham Singh Nagar",
          229943,
          206276
      ],
      [
          "Uttarakhand",
          "Uttarkashi",
          39056,
          36907
      ],
      [
          "West Bengal",
          "Alipurduar",
          143346,
          144924
      ],
      [
          "West Bengal",
          "Bankura",
          345839,
          332740
      ],
      [
          "West Bengal",
          "Birbhum",
          351406,
          357265
      ],
      [
          "West Bengal",
          "Cooch Bihar",
          299794,
          304167
      ],
      [
          "West Bengal",
          "Dakshin Dinajpur",
          159471,
          157899
      ],
      [
          "West Bengal",
          "Darjeeling",
          48106,
          45283
      ],
      [
          "West Bengal",
          "Hooghly",
          409332,
          423999
      ],
      [
          "West Bengal",
          "Howrah",
          381045,
          403115
      ],
      [
          "West Bengal",
          "Jalpaiguri",
          217383,
          231381
      ],
      [
          "West Bengal",
          "Jhargram",
          111047,
          107815
      ],
      [
          "West Bengal",
          "Kalimpong",
          25808,
          25081
      ],
      [
          "West Bengal",
          "Kolkata",
          271215,
          298360
      ],
      [
          "West Bengal",
          "Maldah",
          504925,
          551569
      ],
      [
          "West Bengal",
          "Murshidabad",
          812247,
          887847
      ],
      [
          "West Bengal",
          "Nadia",
          451992,
          450193
      ],
      [
          "West Bengal",
          "North 24 Parganas",
          721834,
          730857
      ],
      [
          "West Bengal",
          "Paschim Bardhaman",
          248293,
          246459
      ],
      [
          "West Bengal",
          "Paschim Medinipur",
          453634,
          446316
      ],
      [
          "West Bengal",
          "Purba Bardhaman",
          395822,
          406028
      ],
      [
          "West Bengal",
          "Purba Medinipur",
          470209,
          467369
      ],
      [
          "West Bengal",
          "Purulia",
          332870,
          320094
      ],
      [
          "West Bengal",
          "Siliguri",
          117188,
          120572
      ],
      [
          "West Bengal",
          "South 24 Parganas",
          752609,
          807933
      ],
      [
          "West Bengal",
          "Uttar Dinajpur",
          325023,
          374265
      ]
  ],
  // Lookup object: state name -> array of 12 class objects. Explorer uses this for instant state/class calculations.
  "stateClass":   {
      "Andaman & Nicobar Islands": [
          {
              "boys": 3076,
              "girls": 2953
          },
          {
              "boys": 2953,
              "girls": 2846
          },
          {
              "boys": 3006,
              "girls": 2857
          },
          {
              "boys": 3111,
              "girls": 2866
          },
          {
              "boys": 2990,
              "girls": 2948
          },
          {
              "boys": 3082,
              "girls": 3025
          },
          {
              "boys": 3031,
              "girls": 3055
          },
          {
              "boys": 3075,
              "girls": 2901
          },
          {
              "boys": 3993,
              "girls": 3469
          },
          {
              "boys": 2551,
              "girls": 2824
          },
          {
              "boys": 1706,
              "girls": 2074
          },
          {
              "boys": 1706,
              "girls": 2029
          }
      ],
      "Andhra Pradesh": [
          {
              "boys": 414182,
              "girls": 377688
          },
          {
              "boys": 388820,
              "girls": 362172
          },
          {
              "boys": 401905,
              "girls": 355722
          },
          {
              "boys": 399765,
              "girls": 339473
          },
          {
              "boys": 384370,
              "girls": 350370
          },
          {
              "boys": 375727,
              "girls": 347299
          },
          {
              "boys": 367368,
              "girls": 341263
          },
          {
              "boys": 361843,
              "girls": 338603
          },
          {
              "boys": 351140,
              "girls": 328508
          },
          {
              "boys": 336824,
              "girls": 320227
          },
          {
              "boys": 234182,
              "girls": 247998
          },
          {
              "boys": 197124,
              "girls": 214360
          }
      ],
      "Arunachal Pradesh": [
          {
              "boys": 21897,
              "girls": 20918
          },
          {
              "boys": 17967,
              "girls": 17559
          },
          {
              "boys": 16709,
              "girls": 16587
          },
          {
              "boys": 15673,
              "girls": 15324
          },
          {
              "boys": 14033,
              "girls": 13972
          },
          {
              "boys": 14966,
              "girls": 15808
          },
          {
              "boys": 14297,
              "girls": 14853
          },
          {
              "boys": 12749,
              "girls": 13586
          },
          {
              "boys": 11974,
              "girls": 13059
          },
          {
              "boys": 8547,
              "girls": 9448
          },
          {
              "boys": 5764,
              "girls": 6633
          },
          {
              "boys": 4884,
              "girls": 5588
          }
      ],
      "Assam": [
          {
              "boys": 430292,
              "girls": 410898
          },
          {
              "boys": 375686,
              "girls": 364565
          },
          {
              "boys": 359371,
              "girls": 351483
          },
          {
              "boys": 348389,
              "girls": 344419
          },
          {
              "boys": 345699,
              "girls": 345903
          },
          {
              "boys": 331083,
              "girls": 346201
          },
          {
              "boys": 306851,
              "girls": 327922
          },
          {
              "boys": 288136,
              "girls": 315058
          },
          {
              "boys": 266374,
              "girls": 304231
          },
          {
              "boys": 201067,
              "girls": 231613
          },
          {
              "boys": 107821,
              "girls": 107412
          },
          {
              "boys": 103849,
              "girls": 101575
          }
      ],
      "Bihar": [
          {
              "boys": 1329212,
              "girls": 1222744
          },
          {
              "boys": 1317553,
              "girls": 1247320
          },
          {
              "boys": 1261161,
              "girls": 1200218
          },
          {
              "boys": 1316462,
              "girls": 1284736
          },
          {
              "boys": 1445792,
              "girls": 1449995
          },
          {
              "boys": 1110672,
              "girls": 1161310
          },
          {
              "boys": 1119617,
              "girls": 1161177
          },
          {
              "boys": 1054211,
              "girls": 1091531
          },
          {
              "boys": 805217,
              "girls": 813026
          },
          {
              "boys": 795373,
              "girls": 810720
          },
          {
              "boys": 451895,
              "girls": 428504
          },
          {
              "boys": 418184,
              "girls": 378860
          }
      ],
      "Chandigarh": [
          {
              "boys": 9069,
              "girls": 8147
          },
          {
              "boys": 9564,
              "girls": 8482
          },
          {
              "boys": 10141,
              "girls": 9020
          },
          {
              "boys": 10306,
              "girls": 9005
          },
          {
              "boys": 10700,
              "girls": 9273
          },
          {
              "boys": 11520,
              "girls": 10089
          },
          {
              "boys": 11716,
              "girls": 10083
          },
          {
              "boys": 11878,
              "girls": 9788
          },
          {
              "boys": 13404,
              "girls": 10705
          },
          {
              "boys": 8452,
              "girls": 7969
          },
          {
              "boys": 11486,
              "girls": 9944
          },
          {
              "boys": 9575,
              "girls": 7973
          }
      ],
      "Chhattisgarh": [
          {
              "boys": 278799,
              "girls": 264259
          },
          {
              "boys": 277106,
              "girls": 264642
          },
          {
              "boys": 273893,
              "girls": 260792
          },
          {
              "boys": 264629,
              "girls": 254144
          },
          {
              "boys": 261677,
              "girls": 251543
          },
          {
              "boys": 252808,
              "girls": 244854
          },
          {
              "boys": 246793,
              "girls": 240227
          },
          {
              "boys": 249894,
              "girls": 246805
          },
          {
              "boys": 252403,
              "girls": 251258
          },
          {
              "boys": 208818,
              "girls": 231329
          },
          {
              "boys": 141187,
              "girls": 165345
          },
          {
              "boys": 137793,
              "girls": 156205
          }
      ],
      "Dadra & Nagar Haveli": [
          {
              "boys": 4654,
              "girls": 4408
          },
          {
              "boys": 4446,
              "girls": 4074
          },
          {
              "boys": 4567,
              "girls": 4069
          },
          {
              "boys": 4277,
              "girls": 3646
          },
          {
              "boys": 4734,
              "girls": 4248
          },
          {
              "boys": 4029,
              "girls": 3651
          },
          {
              "boys": 4105,
              "girls": 3676
          },
          {
              "boys": 2278,
              "girls": 1898
          },
          {
              "boys": 4634,
              "girls": 3873
          },
          {
              "boys": 2806,
              "girls": 2782
          },
          {
              "boys": 2228,
              "girls": 2169
          },
          {
              "boys": 1887,
              "girls": 2042
          }
      ],
      "Daman & Diu": [
          {
              "boys": 2136,
              "girls": 1974
          },
          {
              "boys": 2149,
              "girls": 1842
          },
          {
              "boys": 2174,
              "girls": 1809
          },
          {
              "boys": 2019,
              "girls": 1762
          },
          {
              "boys": 1941,
              "girls": 1736
          },
          {
              "boys": 1962,
              "girls": 1715
          },
          {
              "boys": 1838,
              "girls": 1641
          },
          {
              "boys": 1835,
              "girls": 1621
          },
          {
              "boys": 2121,
              "girls": 1745
          },
          {
              "boys": 1266,
              "girls": 1300
          },
          {
              "boys": 1007,
              "girls": 1089
          },
          {
              "boys": 848,
              "girls": 975
          }
      ],
      "Delhi": [
          {
              "boys": 172571,
              "girls": 155312
          },
          {
              "boys": 185611,
              "girls": 162785
          },
          {
              "boys": 191849,
              "girls": 169282
          },
          {
              "boys": 199383,
              "girls": 173941
          },
          {
              "boys": 214505,
              "girls": 186484
          },
          {
              "boys": 205419,
              "girls": 183230
          },
          {
              "boys": 200354,
              "girls": 175696
          },
          {
              "boys": 200259,
              "girls": 174602
          },
          {
              "boys": 231778,
              "girls": 210175
          },
          {
              "boys": 151714,
              "girls": 133087
          },
          {
              "boys": 147318,
              "girls": 141155
          },
          {
              "boys": 108184,
              "girls": 105923
          }
      ],
      "Goa": [
          {
              "boys": 12972,
              "girls": 12073
          },
          {
              "boys": 13218,
              "girls": 12500
          },
          {
              "boys": 12911,
              "girls": 12196
          },
          {
              "boys": 12665,
              "girls": 11533
          },
          {
              "boys": 12459,
              "girls": 11856
          },
          {
              "boys": 12554,
              "girls": 11658
          },
          {
              "boys": 12387,
              "girls": 11531
          },
          {
              "boys": 12433,
              "girls": 11432
          },
          {
              "boys": 15175,
              "girls": 12640
          },
          {
              "boys": 10424,
              "girls": 10382
          },
          {
              "boys": 9575,
              "girls": 9744
          },
          {
              "boys": 8644,
              "girls": 9256
          }
      ],
      "Gujarat": [
          {
              "boys": 608182,
              "girls": 541382
          },
          {
              "boys": 594857,
              "girls": 530503
          },
          {
              "boys": 585599,
              "girls": 520242
          },
          {
              "boys": 570310,
              "girls": 508069
          },
          {
              "boys": 565538,
              "girls": 504440
          },
          {
              "boys": 523339,
              "girls": 463190
          },
          {
              "boys": 559273,
              "girls": 495157
          },
          {
              "boys": 559376,
              "girls": 484722
          },
          {
              "boys": 570678,
              "girls": 423930
          },
          {
              "boys": 471662,
              "girls": 360295
          },
          {
              "boys": 292541,
              "girls": 247556
          },
          {
              "boys": 269969,
              "girls": 230797
          }
      ],
      "Haryana": [
          {
              "boys": 283453,
              "girls": 233774
          },
          {
              "boys": 290984,
              "girls": 239959
          },
          {
              "boys": 292709,
              "girls": 243177
          },
          {
              "boys": 279533,
              "girls": 229714
          },
          {
              "boys": 272538,
              "girls": 220632
          },
          {
              "boys": 269993,
              "girls": 220670
          },
          {
              "boys": 266837,
              "girls": 218673
          },
          {
              "boys": 265843,
              "girls": 217421
          },
          {
              "boys": 271790,
              "girls": 214613
          },
          {
              "boys": 265451,
              "girls": 207389
          },
          {
              "boys": 181981,
              "girls": 158010
          },
          {
              "boys": 166891,
              "girls": 141957
          }
      ],
      "Himachal Pradesh": [
          {
              "boys": 60814,
              "girls": 55108
          },
          {
              "boys": 60085,
              "girls": 55215
          },
          {
              "boys": 58925,
              "girls": 53391
          },
          {
              "boys": 60816,
              "girls": 55499
          },
          {
              "boys": 60976,
              "girls": 55699
          },
          {
              "boys": 59851,
              "girls": 55180
          },
          {
              "boys": 59149,
              "girls": 53363
          },
          {
              "boys": 58323,
              "girls": 51872
          },
          {
              "boys": 67667,
              "girls": 58384
          },
          {
              "boys": 61180,
              "girls": 56068
          },
          {
              "boys": 56311,
              "girls": 53216
          },
          {
              "boys": 46596,
              "girls": 45781
          }
      ],
      "Jammu & Kashmir": [
          {
              "boys": 128716,
              "girls": 118669
          },
          {
              "boys": 113812,
              "girls": 103644
          },
          {
              "boys": 110367,
              "girls": 100823
          },
          {
              "boys": 108813,
              "girls": 99685
          },
          {
              "boys": 110000,
              "girls": 100322
          },
          {
              "boys": 101246,
              "girls": 92502
          },
          {
              "boys": 99325,
              "girls": 91278
          },
          {
              "boys": 98951,
              "girls": 89787
          },
          {
              "boys": 91462,
              "girls": 80764
          },
          {
              "boys": 82989,
              "girls": 73413
          },
          {
              "boys": 60654,
              "girls": 52852
          },
          {
              "boys": 50990,
              "girls": 46232
          }
      ],
      "Jharkhand": [
          {
              "boys": 415245,
              "girls": 379017
          },
          {
              "boys": 411603,
              "girls": 384033
          },
          {
              "boys": 378456,
              "girls": 350920
          },
          {
              "boys": 399471,
              "girls": 378005
          },
          {
              "boys": 400521,
              "girls": 388890
          },
          {
              "boys": 337321,
              "girls": 340644
          },
          {
              "boys": 327017,
              "girls": 335389
          },
          {
              "boys": 319672,
              "girls": 326865
          },
          {
              "boys": 258952,
              "girls": 261699
          },
          {
              "boys": 217754,
              "girls": 227126
          },
          {
              "boys": 183666,
              "girls": 177105
          },
          {
              "boys": 147453,
              "girls": 142313
          }
      ],
      "Karnataka": [
          {
              "boys": 559107,
              "girls": 519790
          },
          {
              "boys": 578462,
              "girls": 531855
          },
          {
              "boys": 559022,
              "girls": 508414
          },
          {
              "boys": 566850,
              "girls": 525086
          },
          {
              "boys": 566100,
              "girls": 529591
          },
          {
              "boys": 551075,
              "girls": 520892
          },
          {
              "boys": 537674,
              "girls": 507830
          },
          {
              "boys": 518194,
              "girls": 492132
          },
          {
              "boys": 503985,
              "girls": 453273
          },
          {
              "boys": 453132,
              "girls": 426502
          },
          {
              "boys": 290573,
              "girls": 309008
          },
          {
              "boys": 249954,
              "girls": 286384
          }
      ],
      "Kerala": [
          {
              "boys": 251446,
              "girls": 239213
          },
          {
              "boys": 257782,
              "girls": 245963
          },
          {
              "boys": 256079,
              "girls": 244732
          },
          {
              "boys": 250531,
              "girls": 240266
          },
          {
              "boys": 254536,
              "girls": 243008
          },
          {
              "boys": 252395,
              "girls": 242092
          },
          {
              "boys": 251685,
              "girls": 240639
          },
          {
              "boys": 255813,
              "girls": 244020
          },
          {
              "boys": 257677,
              "girls": 244237
          },
          {
              "boys": 257590,
              "girls": 244699
          },
          {
              "boys": 214516,
              "girls": 222200
          },
          {
              "boys": 208710,
              "girls": 222782
          }
      ],
      "Ladakh": [
          {
              "boys": 2777,
              "girls": 2514
          },
          {
              "boys": 2354,
              "girls": 2312
          },
          {
              "boys": 2182,
              "girls": 2174
          },
          {
              "boys": 2161,
              "girls": 2145
          },
          {
              "boys": 2101,
              "girls": 2173
          },
          {
              "boys": 2005,
              "girls": 2122
          },
          {
              "boys": 1948,
              "girls": 2029
          },
          {
              "boys": 1919,
              "girls": 1957
          },
          {
              "boys": 1699,
              "girls": 1900
          },
          {
              "boys": 1698,
              "girls": 1859
          },
          {
              "boys": 1244,
              "girls": 1498
          },
          {
              "boys": 890,
              "girls": 1234
          }
      ],
      "Lakshadweep": [
          {
              "boys": 551,
              "girls": 461
          },
          {
              "boys": 511,
              "girls": 514
          },
          {
              "boys": 533,
              "girls": 529
          },
          {
              "boys": 482,
              "girls": 481
          },
          {
              "boys": 605,
              "girls": 457
          },
          {
              "boys": 353,
              "girls": 406
          },
          {
              "boys": 261,
              "girls": 267
          },
          {
              "boys": 632,
              "girls": 600
          },
          {
              "boys": 420,
              "girls": 476
          },
          {
              "boys": 414,
              "girls": 467
          },
          {
              "boys": 458,
              "girls": 508
          },
          {
              "boys": 485,
              "girls": 538
          }
      ],
      "Madhya Pradesh": [
          {
              "boys": 817784,
              "girls": 751968
          },
          {
              "boys": 783820,
              "girls": 721142
          },
          {
              "boys": 821033,
              "girls": 757522
          },
          {
              "boys": 781760,
              "girls": 723297
          },
          {
              "boys": 760148,
              "girls": 696251
          },
          {
              "boys": 761197,
              "girls": 696637
          },
          {
              "boys": 736684,
              "girls": 674837
          },
          {
              "boys": 747617,
              "girls": 679161
          },
          {
              "boys": 709286,
              "girls": 598072
          },
          {
              "boys": 586366,
              "girls": 514331
          },
          {
              "boys": 374000,
              "girls": 347864
          },
          {
              "boys": 390885,
              "girls": 348435
          }
      ],
      "Maharashtra": [
          {
              "boys": 994970,
              "girls": 904500
          },
          {
              "boys": 1033743,
              "girls": 930580
          },
          {
              "boys": 1052220,
              "girls": 924993
          },
          {
              "boys": 1069738,
              "girls": 935798
          },
          {
              "boys": 1066888,
              "girls": 932078
          },
          {
              "boys": 1047314,
              "girls": 926710
          },
          {
              "boys": 1035770,
              "girls": 915058
          },
          {
              "boys": 1021741,
              "girls": 901441
          },
          {
              "boys": 1027315,
              "girls": 881661
          },
          {
              "boys": 961230,
              "girls": 834800
          },
          {
              "boys": 709612,
              "girls": 644771
          },
          {
              "boys": 767101,
              "girls": 654593
          }
      ],
      "Manipur": [
          {
              "boys": 41950,
              "girls": 39982
          },
          {
              "boys": 36057,
              "girls": 34184
          },
          {
              "boys": 32486,
              "girls": 31213
          },
          {
              "boys": 30854,
              "girls": 29385
          },
          {
              "boys": 29582,
              "girls": 28162
          },
          {
              "boys": 26834,
              "girls": 25725
          },
          {
              "boys": 25767,
              "girls": 25653
          },
          {
              "boys": 26198,
              "girls": 25667
          },
          {
              "boys": 23465,
              "girls": 22727
          },
          {
              "boys": 21160,
              "girls": 21331
          },
          {
              "boys": 17412,
              "girls": 16925
          },
          {
              "boys": 16055,
              "girls": 15489
          }
      ],
      "Meghalaya": [
          {
              "boys": 70620,
              "girls": 67122
          },
          {
              "boys": 56627,
              "girls": 54206
          },
          {
              "boys": 53166,
              "girls": 51748
          },
          {
              "boys": 46930,
              "girls": 47772
          },
          {
              "boys": 41171,
              "girls": 42905
          },
          {
              "boys": 42259,
              "girls": 45661
          },
          {
              "boys": 36552,
              "girls": 41413
          },
          {
              "boys": 33580,
              "girls": 38682
          },
          {
              "boys": 29675,
              "girls": 35213
          },
          {
              "boys": 23148,
              "girls": 28015
          },
          {
              "boys": 13742,
              "girls": 16092
          },
          {
              "boys": 13723,
              "girls": 16681
          }
      ],
      "Mizoram": [
          {
              "boys": 17433,
              "girls": 15977
          },
          {
              "boys": 13692,
              "girls": 13029
          },
          {
              "boys": 13128,
              "girls": 12531
          },
          {
              "boys": 12970,
              "girls": 12357
          },
          {
              "boys": 12492,
              "girls": 11903
          },
          {
              "boys": 12479,
              "girls": 11662
          },
          {
              "boys": 11560,
              "girls": 11224
          },
          {
              "boys": 10734,
              "girls": 10370
          },
          {
              "boys": 10868,
              "girls": 10779
          },
          {
              "boys": 9606,
              "girls": 10346
          },
          {
              "boys": 5925,
              "girls": 6110
          },
          {
              "boys": 6181,
              "girls": 6742
          }
      ],
      "Nagaland": [
          {
              "boys": 21300,
              "girls": 20073
          },
          {
              "boys": 19659,
              "girls": 18524
          },
          {
              "boys": 19008,
              "girls": 18189
          },
          {
              "boys": 17508,
              "girls": 17279
          },
          {
              "boys": 17798,
              "girls": 16986
          },
          {
              "boys": 17332,
              "girls": 16901
          },
          {
              "boys": 16068,
              "girls": 16354
          },
          {
              "boys": 16005,
              "girls": 16492
          },
          {
              "boys": 16601,
              "girls": 16665
          },
          {
              "boys": 10640,
              "girls": 11531
          },
          {
              "boys": 9118,
              "girls": 9126
          },
          {
              "boys": 6912,
              "girls": 7598
          }
      ],
      "Odisha": [
          {
              "boys": 362940,
              "girls": 340189
          },
          {
              "boys": 367582,
              "girls": 341910
          },
          {
              "boys": 380460,
              "girls": 356212
          },
          {
              "boys": 377074,
              "girls": 354644
          },
          {
              "boys": 360579,
              "girls": 337229
          },
          {
              "boys": 361921,
              "girls": 336887
          },
          {
              "boys": 358686,
              "girls": 333110
          },
          {
              "boys": 361042,
              "girls": 334418
          },
          {
              "boys": 335157,
              "girls": 313462
          },
          {
              "boys": 303940,
              "girls": 299955
          },
          {
              "boys": 187799,
              "girls": 190814
          },
          {
              "boys": 197387,
              "girls": 193497
          }
      ],
      "Puducherry": [
          {
              "boys": 10071,
              "girls": 9433
          },
          {
              "boys": 10347,
              "girls": 9596
          },
          {
              "boys": 10821,
              "girls": 10012
          },
          {
              "boys": 10488,
              "girls": 9891
          },
          {
              "boys": 10740,
              "girls": 10158
          },
          {
              "boys": 10915,
              "girls": 9994
          },
          {
              "boys": 10764,
              "girls": 10155
          },
          {
              "boys": 10620,
              "girls": 10212
          },
          {
              "boys": 10993,
              "girls": 10332
          },
          {
              "boys": 9993,
              "girls": 9901
          },
          {
              "boys": 8369,
              "girls": 9164
          },
          {
              "boys": 8194,
              "girls": 9105
          }
      ],
      "Punjab": [
          {
              "boys": 261375,
              "girls": 223647
          },
          {
              "boys": 249806,
              "girls": 209507
          },
          {
              "boys": 259802,
              "girls": 220238
          },
          {
              "boys": 256199,
              "girls": 218052
          },
          {
              "boys": 251533,
              "girls": 213931
          },
          {
              "boys": 252730,
              "girls": 212330
          },
          {
              "boys": 246808,
              "girls": 205767
          },
          {
              "boys": 274803,
              "girls": 235100
          },
          {
              "boys": 257554,
              "girls": 206010
          },
          {
              "boys": 271280,
              "girls": 242713
          },
          {
              "boys": 201107,
              "girls": 171201
          },
          {
              "boys": 179876,
              "girls": 154496
          }
      ],
      "Rajasthan": [
          {
              "boys": 952473,
              "girls": 850088
          },
          {
              "boys": 884427,
              "girls": 804104
          },
          {
              "boys": 857845,
              "girls": 768166
          },
          {
              "boys": 827944,
              "girls": 735217
          },
          {
              "boys": 824623,
              "girls": 733737
          },
          {
              "boys": 758453,
              "girls": 654250
          },
          {
              "boys": 727197,
              "girls": 617999
          },
          {
              "boys": 715470,
              "girls": 604055
          },
          {
              "boys": 753811,
              "girls": 608236
          },
          {
              "boys": 692661,
              "girls": 560740
          },
          {
              "boys": 514778,
              "girls": 415566
          },
          {
              "boys": 518702,
              "girls": 395126
          }
      ],
      "Sikkim": [
          {
              "boys": 4966,
              "girls": 4387
          },
          {
              "boys": 4965,
              "girls": 4436
          },
          {
              "boys": 5001,
              "girls": 4441
          },
          {
              "boys": 5135,
              "girls": 4628
          },
          {
              "boys": 5673,
              "girls": 5017
          },
          {
              "boys": 5394,
              "girls": 5124
          },
          {
              "boys": 5344,
              "girls": 5332
          },
          {
              "boys": 5802,
              "girls": 5804
          },
          {
              "boys": 7498,
              "girls": 7728
          },
          {
              "boys": 4938,
              "girls": 5933
          },
          {
              "boys": 3407,
              "girls": 4107
          },
          {
              "boys": 3412,
              "girls": 4178
          }
      ],
      "Tamilnadu": [
          {
              "boys": 523424,
              "girls": 486201
          },
          {
              "boys": 537186,
              "girls": 499964
          },
          {
              "boys": 558142,
              "girls": 520435
          },
          {
              "boys": 540429,
              "girls": 504558
          },
          {
              "boys": 538040,
              "girls": 504501
          },
          {
              "boys": 536785,
              "girls": 505357
          },
          {
              "boys": 545120,
              "girls": 512771
          },
          {
              "boys": 532774,
              "girls": 505356
          },
          {
              "boys": 531577,
              "girls": 497868
          },
          {
              "boys": 505121,
              "girls": 491719
          },
          {
              "boys": 405318,
              "girls": 454244
          },
          {
              "boys": 378052,
              "girls": 442881
          }
      ],
      "Telangana": [
          {
              "boys": 315467,
              "girls": 290119
          },
          {
              "boys": 324931,
              "girls": 298640
          },
          {
              "boys": 331009,
              "girls": 306554
          },
          {
              "boys": 327579,
              "girls": 300993
          },
          {
              "boys": 320185,
              "girls": 294677
          },
          {
              "boys": 302778,
              "girls": 283453
          },
          {
              "boys": 296642,
              "girls": 280770
          },
          {
              "boys": 286885,
              "girls": 273532
          },
          {
              "boys": 278283,
              "girls": 266891
          },
          {
              "boys": 279072,
              "girls": 267793
          },
          {
              "boys": 190943,
              "girls": 204492
          },
          {
              "boys": 162638,
              "girls": 181149
          }
      ],
      "Tripura": [
          {
              "boys": 34711,
              "girls": 33717
          },
          {
              "boys": 32966,
              "girls": 31626
          },
          {
              "boys": 33478,
              "girls": 32204
          },
          {
              "boys": 33124,
              "girls": 33049
          },
          {
              "boys": 32497,
              "girls": 31218
          },
          {
              "boys": 32659,
              "girls": 31765
          },
          {
              "boys": 31955,
              "girls": 31419
          },
          {
              "boys": 31957,
              "girls": 32062
          },
          {
              "boys": 35299,
              "girls": 34706
          },
          {
              "boys": 25741,
              "girls": 27209
          },
          {
              "boys": 15970,
              "girls": 15932
          },
          {
              "boys": 14314,
              "girls": 13554
          }
      ],
      "Uttar Pradesh": [
          {
              "boys": 2674341,
              "girls": 2474011
          },
          {
              "boys": 2570352,
              "girls": 2379436
          },
          {
              "boys": 2486267,
              "girls": 2318754
          },
          {
              "boys": 2319375,
              "girls": 2175268
          },
          {
              "boys": 2223011,
              "girls": 2090124
          },
          {
              "boys": 1865119,
              "girls": 1755501
          },
          {
              "boys": 1889654,
              "girls": 1783246
          },
          {
              "boys": 1896080,
              "girls": 1788395
          },
          {
              "boys": 1666012,
              "girls": 1393952
          },
          {
              "boys": 1673569,
              "girls": 1399659
          },
          {
              "boys": 1196136,
              "girls": 1027719
          },
          {
              "boys": 1268875,
              "girls": 1047203
          }
      ],
      "Uttarakhand": [
          {
              "boys": 120151,
              "girls": 105370
          },
          {
              "boys": 113848,
              "girls": 99480
          },
          {
              "boys": 111751,
              "girls": 98557
          },
          {
              "boys": 109520,
              "girls": 96531
          },
          {
              "boys": 109632,
              "girls": 97591
          },
          {
              "boys": 104758,
              "girls": 93485
          },
          {
              "boys": 103518,
              "girls": 93566
          },
          {
              "boys": 103066,
              "girls": 93396
          },
          {
              "boys": 102610,
              "girls": 90387
          },
          {
              "boys": 100458,
              "girls": 90482
          },
          {
              "boys": 76505,
              "girls": 74365
          },
          {
              "boys": 75684,
              "girls": 75159
          }
      ],
      "West Bengal": [
          {
              "boys": 857722,
              "girls": 819127
          },
          {
              "boys": 858210,
              "girls": 820828
          },
          {
              "boys": 845955,
              "girls": 810957
          },
          {
              "boys": 844520,
              "girls": 810635
          },
          {
              "boys": 760828,
              "girls": 753440
          },
          {
              "boys": 687058,
              "girls": 687594
          },
          {
              "boys": 630446,
              "girls": 630167
          },
          {
              "boys": 728437,
              "girls": 784308
          },
          {
              "boys": 720928,
              "girls": 839511
          },
          {
              "boys": 554246,
              "girls": 689955
          },
          {
              "boys": 450666,
              "girls": 522874
          },
          {
              "boys": 411422,
              "girls": 472135
          }
      ]
  }
};
