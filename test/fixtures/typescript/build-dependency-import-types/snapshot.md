## blanks: code

```
let a1                     ;
;                                  
function f3(x                     )                      { return x; }
;                                      
;                                     
const v7 = 1                                  ;
const v8 = 1                              ;
;                                    
;                                        
;                               
let a12                           ;
;                                          
class C14 { p                        }
const id =     (x   ) => x;
const v15 = id                      (1);
;                                            
function f17(x                       ) {}
const f18 = ()                       => 1;
let a19                             ;
let a20                        ;
let a21 =                                       () => 1;
const o1 = { k: import("./v1.ts") };
const c2 = Math.random() > 2 ? null : import("./v2.ts");
const t3 = typeof import("./v3.ts");
label4: import("./v4.ts");
switch (1) { case 1: import("./v5.ts"); }
const p6 = import("./v6.ts")                    ;
const a7 = [1].map(()                   => import("./v7.ts"));
void import("./v8.ts");
const l9 = [import("./v9.ts")];
const u10 = (0, import("./v10.ts"));
let a22                    ;
;                             
const w24 = 1                                 ;
let type         , A25         ;
type
A25 = import("./v11.ts");
import("./v12.ts").then(() => {});
const w13 = import("./v13.ts").catch(() => {});
const w14 = true ? import("./v14.ts") : null;
const w15 = (x15 == import("./v15.ts")); var x15;
let as         ;
as
import("./v16.ts");
const w17 = import("./v17.ts").y;

```

## tokenizes: tokens

```
name[0,3] name[4,6] ;[27,28] ;[29,30] function[65,73] name[74,76] ([76,77] name[77,78] )[99,100] {[122,123] return[124,130] name[131,132] ;[132,133] }[134,135] ;[136,137] ;[176,177] const[215,220] name[221,223] =[224,225] num[226,227] ;[261,262] const[263,268] name[269,271] =[272,273] num[274,275] ;[305,306] ;[307,308] ;[345,346] ;[387,388] name[420,423] name[424,427] ;[454,455] ;[456,457] class[500,505] name[506,509] {[510,511] name[512,513] }[537,538] const[539,544] name[545,547] =[548,549] ([554,555] name[555,556] )[559,560] =>[561,563] name[564,565] ;[565,566] const[567,572] name[573,576] =[577,578] name[579,581] ([603,604] num[604,605] )[605,606] ;[606,607] ;[608,609] function[654,662] name[663,666] ([666,667] name[667,668] )[691,692] {[693,694] }[694,695] const[696,701] name[702,705] =[706,707] ([708,709] )[709,710] =>[733,735] num[736,737] ;[737,738] name[739,742] name[743,746] ;[775,776] name[777,780] name[781,784] ;[808,809] name[810,813] name[814,817] =[818,819] ([858,859] )[859,860] =>[861,863] num[864,865] ;[865,866] const[867,872] name[873,875] =[876,877] {[878,879] name[880,881] :[881,882] import[883,889] ([889,890] string[890,899|891,898]="./v1.ts" )[899,900] }[901,902] ;[902,903] const[904,909] name[910,912] =[913,914] name[915,919] .[919,920] name[920,926] ([926,927] )[927,928] </>/<=/>=[929,930] num[931,932] ?[933,934] null[935,939] :[940,941] import[942,948] ([948,949] string[949,958|950,957]="./v2.ts" )[958,959] ;[959,960] const[961,966] name[967,969] =[970,971] typeof[972,978] import[979,985] ([985,986] string[986,995|987,994]="./v3.ts" )[995,996] ;[996,997] name[998,1004] :[1004,1005] import[1006,1012] ([1012,1013] string[1013,1022|1014,1021]="./v4.ts" )[1022,1023] ;[1023,1024] switch[1025,1031] ([1032,1033] num[1033,1034] )[1034,1035] {[1036,1037] case[1038,1042] num[1043,1044] :[1044,1045] import[1046,1052] ([1052,1053] string[1053,1062|1054,1061]="./v5.ts" )[1062,1063] ;[1063,1064] }[1065,1066] const[1067,1072] name[1073,1075] =[1076,1077] import[1078,1084] ([1084,1085] string[1085,1094|1086,1093]="./v6.ts" )[1094,1095] ;[1115,1116] const[1117,1122] name[1123,1125] =[1126,1127] [[1128,1129] num[1129,1130] ][1130,1131] .[1131,1132] name[1132,1135] ([1135,1136] ([1136,1137] )[1137,1138] =>[1157,1159] import[1160,1166] ([1166,1167] string[1167,1176|1168,1175]="./v7.ts" )[1176,1177] )[1177,1178] ;[1178,1179] void[1180,1184] import[1185,1191] ([1191,1192] string[1192,1201|1193,1200]="./v8.ts" )[1201,1202] ;[1202,1203] const[1204,1209] name[1210,1212] =[1213,1214] [[1215,1216] import[1216,1222] ([1222,1223] string[1223,1232|1224,1231]="./v9.ts" )[1232,1233] ][1233,1234] ;[1234,1235] const[1236,1241] name[1242,1245] =[1246,1247] ([1248,1249] num[1249,1250] ,[1250,1251] import[1252,1258] ([1258,1259] string[1259,1269|1260,1268]="./v10.ts" )[1269,1270] )[1270,1271] ;[1271,1272] name[1273,1276] name[1277,1280] ;[1300,1301] ;[1302,1303] const[1333,1338] name[1339,1342] =[1343,1344] num[1345,1346] ;[1379,1380] name[1381,1384] name[1385,1389] ,[1398,1399] name[1400,1403] ;[1412,1413] name[1414,1418] name[1419,1422] =[1423,1424] import[1425,1431] ([1431,1432] string[1432,1442|1433,1441]="./v11.ts" )[1442,1443] ;[1443,1444] import[1445,1451] ([1451,1452] string[1452,1462|1453,1461]="./v12.ts" )[1462,1463] .[1463,1464] name[1464,1468] ([1468,1469] ([1469,1470] )[1470,1471] =>[1472,1474] {[1475,1476] }[1476,1477] )[1477,1478] ;[1478,1479] const[1480,1485] name[1486,1489] =[1490,1491] import[1492,1498] ([1498,1499] string[1499,1509|1500,1508]="./v13.ts" )[1509,1510] .[1510,1511] catch[1511,1516] ([1516,1517] ([1517,1518] )[1518,1519] =>[1520,1522] {[1523,1524] }[1524,1525] )[1525,1526] ;[1526,1527] const[1528,1533] name[1534,1537] =[1538,1539] true[1540,1544] ?[1545,1546] import[1547,1553] ([1553,1554] string[1554,1564|1555,1563]="./v14.ts" )[1564,1565] :[1566,1567] null[1568,1572] ;[1572,1573] const[1574,1579] name[1580,1583] =[1584,1585] ([1586,1587] name[1587,1590] ==/!=/===/!==[1591,1593] import[1594,1600] ([1600,1601] string[1601,1611|1602,1610]="./v15.ts" )[1611,1612] )[1612,1613] ;[1613,1614] var[1615,1618] name[1619,1622] ;[1622,1623] name[1624,1627] name[1628,1630] ;[1639,1640] name[1641,1643] import[1644,1650] ([1650,1651] string[1651,1661|1652,1660]="./v16.ts" )[1661,1662] ;[1662,1663] const[1664,1669] name[1670,1673] =[1674,1675] import[1676,1682] ([1682,1683] string[1683,1693|1684,1692]="./v17.ts" )[1693,1694] .[1694,1695] name[1695,1696] ;[1696,1697] end=1698
```

## parses: tree

```
Program[0,1698] sourceType="module"
  body[0]: VariableDeclaration[0,28] kind="let"
    declarations: VariableDeclarator[4,6]
      id: Identifier[4,6] name="a1"
  body[1]: FunctionDeclaration[65,135]
    id: Identifier[74,76] name="f3"
    params: Identifier[77,78] name="x"
    body: BlockStatement[122,135]
      body: ReturnStatement[124,133]
        argument: Identifier[131,132] name="x"
  body[2]: VariableDeclaration[215,262] kind="const"
    declarations: VariableDeclarator[221,227]
      id: Identifier[221,223] name="v7"
      init: Literal[226,227] value=1 raw="1"
  body[3]: VariableDeclaration[263,306] kind="const"
    declarations: VariableDeclarator[269,275]
      id: Identifier[269,271] name="v8"
      init: Literal[274,275] value=1 raw="1"
  body[4]: VariableDeclaration[420,455] kind="let"
    declarations: VariableDeclarator[424,427]
      id: Identifier[424,427] name="a12"
  body[5]: ClassDeclaration[500,538]
    id: Identifier[506,509] name="C14"
    body: ClassBody[510,538]
      body: PropertyDefinition[512,513]
        key: Identifier[512,513] name="p"
  body[6]: VariableDeclaration[539,566] kind="const"
    declarations: VariableDeclarator[545,565]
      id: Identifier[545,547] name="id"
      init: ArrowFunctionExpression[554,565] expression
        params: Identifier[555,556] name="x"
        body: Identifier[564,565] name="x"
  body[7]: VariableDeclaration[567,607] kind="const"
    declarations: VariableDeclarator[573,606]
      id: Identifier[573,576] name="v15"
      init: CallExpression[579,606]
        callee: Identifier[579,581] name="id"
        arguments: Literal[604,605] value=1 raw="1"
  body[8]: FunctionDeclaration[654,695]
    id: Identifier[663,666] name="f17"
    params: Identifier[667,668] name="x"
    body: BlockStatement[693,695]
  body[9]: VariableDeclaration[696,738] kind="const"
    declarations: VariableDeclarator[702,737]
      id: Identifier[702,705] name="f18"
      init: ArrowFunctionExpression[708,737] expression
        body: Literal[736,737] value=1 raw="1"
  body[10]: VariableDeclaration[739,776] kind="let"
    declarations: VariableDeclarator[743,746]
      id: Identifier[743,746] name="a19"
  body[11]: VariableDeclaration[777,809] kind="let"
    declarations: VariableDeclarator[781,784]
      id: Identifier[781,784] name="a20"
  body[12]: VariableDeclaration[810,866] kind="let"
    declarations: VariableDeclarator[814,865]
      id: Identifier[814,817] name="a21"
      init: ArrowFunctionExpression[858,865] expression
        body: Literal[864,865] value=1 raw="1"
  body[13]: VariableDeclaration[867,903] kind="const"
    declarations: VariableDeclarator[873,902]
      id: Identifier[873,875] name="o1"
      init: ObjectExpression[878,902]
        properties: Property[880,900] kind="init"
          key: Identifier[880,881] name="k"
          value: ImportExpression[883,900]
            source: Literal[890,899] value="./v1.ts" raw="\"./v1.ts\""
  body[14]: VariableDeclaration[904,960] kind="const"
    declarations: VariableDeclarator[910,959]
      id: Identifier[910,912] name="c2"
      init: ConditionalExpression[915,959]
        test: BinaryExpression[915,932] operator=">"
          left: CallExpression[915,928]
            callee: MemberExpression[915,926]
              object: Identifier[915,919] name="Math"
              property: Identifier[920,926] name="random"
          right: Literal[931,932] value=2 raw="2"
        consequent: Literal[935,939] raw="null"
        alternate: ImportExpression[942,959]
          source: Literal[949,958] value="./v2.ts" raw="\"./v2.ts\""
  body[15]: VariableDeclaration[961,997] kind="const"
    declarations: VariableDeclarator[967,996]
      id: Identifier[967,969] name="t3"
      init: UnaryExpression[972,996] prefix operator="typeof"
        argument: ImportExpression[979,996]
          source: Literal[986,995] value="./v3.ts" raw="\"./v3.ts\""
  body[16]: LabeledStatement[998,1024]
    label: Identifier[998,1004] name="label4"
    body: ExpressionStatement[1006,1024]
      expression: ImportExpression[1006,1023]
        source: Literal[1013,1022] value="./v4.ts" raw="\"./v4.ts\""
  body[17]: SwitchStatement[1025,1066]
    discriminant: Literal[1033,1034] value=1 raw="1"
    cases: SwitchCase[1038,1064]
      test: Literal[1043,1044] value=1 raw="1"
      consequent: ExpressionStatement[1046,1064]
        expression: ImportExpression[1046,1063]
          source: Literal[1053,1062] value="./v5.ts" raw="\"./v5.ts\""
  body[18]: VariableDeclaration[1067,1116] kind="const"
    declarations: VariableDeclarator[1073,1095]
      id: Identifier[1073,1075] name="p6"
      init: ImportExpression[1078,1095]
        source: Literal[1085,1094] value="./v6.ts" raw="\"./v6.ts\""
  body[19]: VariableDeclaration[1117,1179] kind="const"
    declarations: VariableDeclarator[1123,1178]
      id: Identifier[1123,1125] name="a7"
      init: CallExpression[1128,1178]
        callee: MemberExpression[1128,1135]
          object: ArrayExpression[1128,1131]
            elements: Literal[1129,1130] value=1 raw="1"
          property: Identifier[1132,1135] name="map"
        arguments: ArrowFunctionExpression[1136,1177] expression
          body: ImportExpression[1160,1177]
            source: Literal[1167,1176] value="./v7.ts" raw="\"./v7.ts\""
  body[20]: ExpressionStatement[1180,1203]
    expression: UnaryExpression[1180,1202] prefix operator="void"
      argument: ImportExpression[1185,1202]
        source: Literal[1192,1201] value="./v8.ts" raw="\"./v8.ts\""
  body[21]: VariableDeclaration[1204,1235] kind="const"
    declarations: VariableDeclarator[1210,1234]
      id: Identifier[1210,1212] name="l9"
      init: ArrayExpression[1215,1234]
        elements: ImportExpression[1216,1233]
          source: Literal[1223,1232] value="./v9.ts" raw="\"./v9.ts\""
  body[22]: VariableDeclaration[1236,1272] kind="const"
    declarations: VariableDeclarator[1242,1271]
      id: Identifier[1242,1245] name="u10"
      init: SequenceExpression[1249,1270]
        expressions[0]: Literal[1249,1250] value=0 raw="0"
        expressions[1]: ImportExpression[1252,1270]
          source: Literal[1259,1269] value="./v10.ts" raw="\"./v10.ts\""
  body[23]: VariableDeclaration[1273,1301] kind="let"
    declarations: VariableDeclarator[1277,1280]
      id: Identifier[1277,1280] name="a22"
  body[24]: VariableDeclaration[1333,1380] kind="const"
    declarations: VariableDeclarator[1339,1346]
      id: Identifier[1339,1342] name="w24"
      init: Literal[1345,1346] value=1 raw="1"
  body[25]: VariableDeclaration[1381,1413] kind="let"
    declarations[0]: VariableDeclarator[1385,1389]
      id: Identifier[1385,1389] name="type"
    declarations[1]: VariableDeclarator[1400,1403]
      id: Identifier[1400,1403] name="A25"
  body[26]: ExpressionStatement[1414,1418]
    expression: Identifier[1414,1418] name="type"
  body[27]: ExpressionStatement[1419,1444]
    expression: AssignmentExpression[1419,1443] operator="="
      left: Identifier[1419,1422] name="A25"
      right: ImportExpression[1425,1443]
        source: Literal[1432,1442] value="./v11.ts" raw="\"./v11.ts\""
  body[28]: ExpressionStatement[1445,1479]
    expression: CallExpression[1445,1478]
      callee: MemberExpression[1445,1468]
        object: ImportExpression[1445,1463]
          source: Literal[1452,1462] value="./v12.ts" raw="\"./v12.ts\""
        property: Identifier[1464,1468] name="then"
      arguments: ArrowFunctionExpression[1469,1477]
        body: BlockStatement[1475,1477]
  body[29]: VariableDeclaration[1480,1527] kind="const"
    declarations: VariableDeclarator[1486,1526]
      id: Identifier[1486,1489] name="w13"
      init: CallExpression[1492,1526]
        callee: MemberExpression[1492,1516]
          object: ImportExpression[1492,1510]
            source: Literal[1499,1509] value="./v13.ts" raw="\"./v13.ts\""
          property: Identifier[1511,1516] name="catch"
        arguments: ArrowFunctionExpression[1517,1525]
          body: BlockStatement[1523,1525]
  body[30]: VariableDeclaration[1528,1573] kind="const"
    declarations: VariableDeclarator[1534,1572]
      id: Identifier[1534,1537] name="w14"
      init: ConditionalExpression[1540,1572]
        test: Literal[1540,1544] value=true raw="true"
        consequent: ImportExpression[1547,1565]
          source: Literal[1554,1564] value="./v14.ts" raw="\"./v14.ts\""
        alternate: Literal[1568,1572] raw="null"
  body[31]: VariableDeclaration[1574,1614] kind="const"
    declarations: VariableDeclarator[1580,1613]
      id: Identifier[1580,1583] name="w15"
      init: BinaryExpression[1587,1612] operator="=="
        left: Identifier[1587,1590] name="x15"
        right: ImportExpression[1594,1612]
          source: Literal[1601,1611] value="./v15.ts" raw="\"./v15.ts\""
  body[32]: VariableDeclaration[1615,1623] kind="var"
    declarations: VariableDeclarator[1619,1622]
      id: Identifier[1619,1622] name="x15"
  body[33]: VariableDeclaration[1624,1640] kind="let"
    declarations: VariableDeclarator[1628,1630]
      id: Identifier[1628,1630] name="as"
  body[34]: ExpressionStatement[1641,1643]
    expression: Identifier[1641,1643] name="as"
  body[35]: ExpressionStatement[1644,1663]
    expression: ImportExpression[1644,1662]
      source: Literal[1651,1661] value="./v16.ts" raw="\"./v16.ts\""
  body[36]: VariableDeclaration[1664,1697] kind="const"
    declarations: VariableDeclarator[1670,1696]
      id: Identifier[1670,1673] name="w17"
      init: MemberExpression[1676,1696]
        object: ImportExpression[1676,1694]
          source: Literal[1683,1693] value="./v17.ts" raw="\"./v17.ts\""
        property: Identifier[1695,1696] name="y"
```

## prints {"mode":"beautify"}: code

```
let a1;
function f3(x) {
  return x;
}
const v7 = 1;
const v8 = 1;
let a12;
class C14 {
  p;
}
const id = (x) => x;
const v15 = id(1);
function f17(x) {}
const f18 = () => 1;
let a19;
let a20;
let a21 = () => 1;
const o1 = { k: import("./v1.ts") };
const c2 = Math.random() > 2 ? null : import("./v2.ts");
const t3 = typeof import("./v3.ts");
label4: import("./v4.ts");
switch (1) {
  case 1:
    import("./v5.ts");
}
const p6 = import("./v6.ts");
const a7 = [1].map(() => import("./v7.ts"));
void import("./v8.ts");
const l9 = [import("./v9.ts")];
const u10 = (0, import("./v10.ts"));
let a22;
const w24 = 1;
let type, A25;
type;
A25 = import("./v11.ts");
import("./v12.ts").then(() => {});
const w13 = import("./v13.ts").catch(() => {});
const w14 = true ? import("./v14.ts") : null;
const w15 = x15 == import("./v15.ts");
var x15;
let as;
as;
import("./v16.ts");
const w17 = import("./v17.ts").y;
```

## prints {"mode":"minify"}: code

```
let a1;function f3(x){return x}const v7=1;const v8=1;let a12;class C14{p}const id=x=>x;const v15=id(1);function f17(x){}const f18=()=>1;let a19;let a20;let a21=()=>1;const o1={k:import("./v1.ts")};const c2=Math.random()>2?null:import("./v2.ts");const t3=typeof import("./v3.ts");label4:import("./v4.ts");switch(1){case 1:import("./v5.ts")}const p6=import("./v6.ts");const a7=[1].map(()=>import("./v7.ts"));void import("./v8.ts");const l9=[import("./v9.ts")];const u10=(0,import("./v10.ts"));let a22;const w24=1;let type,A25;type;A25=import("./v11.ts");import("./v12.ts").then(()=>{});const w13=import("./v13.ts").catch(()=>{});const w14=true?import("./v14.ts"):null;const w15=x15==import("./v15.ts");var x15;let as;as;import("./v16.ts");const w17=import("./v17.ts").y;
```

## prints {"mode":"copy"}: code

```
let a1                     ;
;                                  
function f3(x                     )                      { return x; }
;                                      
;                                     
const v7 = 1                                  ;
const v8 = 1                              ;
;                                    
;                                        
;                               
let a12                           ;
;                                          
class C14 { p                        }
const id =     (x   ) => x;
const v15 = id                      (1);
;                                            
function f17(x                       ) {}
const f18 = ()                       => 1;
let a19                             ;
let a20                        ;
let a21 =                                       () => 1;
const o1 = { k: import("./v1.ts") };
const c2 = Math.random() > 2 ? null : import("./v2.ts");
const t3 = typeof import("./v3.ts");
label4: import("./v4.ts");
switch (1) { case 1: import("./v5.ts"); }
const p6 = import("./v6.ts")                    ;
const a7 = [1].map(()                   => import("./v7.ts"));
void import("./v8.ts");
const l9 = [import("./v9.ts")];
const u10 = (0, import("./v10.ts"));
let a22                    ;
;                             
const w24 = 1                                 ;
let type         , A25         ;
type
A25 = import("./v11.ts");
import("./v12.ts").then(() => {});
const w13 = import("./v13.ts").catch(() => {});
const w14 = true ? import("./v14.ts") : null;
const w15 = (x15 == import("./v15.ts")); var x15;
let as         ;
as
import("./v16.ts");
const w17 = import("./v17.ts").y;

```

## writes TypeScript's nodes: tree

```
Program[0,1698] sourceType="module"
  body[0]: VariableDeclaration[0,28] kind="let"
    declarations: VariableDeclarator[4,27]
      id: Identifier[4,27] name="a1"
        typeAnnotation: TSTypeAnnotation[6,27]
          typeAnnotation: TSImportType[8,27]
            source: Literal[15,24] value="./a1.ts" raw="\"./a1.ts\""
            qualifier: Identifier[26,27] name="T"
  body[1]: TSTypeAliasDeclaration[29,64]
    id: Identifier[34,36] name="A2"
    typeAnnotation: TSTypeQuery[39,63]
      exprName: TSImportType[46,63]
        source: Literal[53,62] value="./a2.ts" raw="\"./a2.ts\""
  body[2]: FunctionDeclaration[65,135]
    id: Identifier[74,76] name="f3"
    params: Identifier[77,99] name="x"
      typeAnnotation: TSTypeAnnotation[78,99]
        typeAnnotation: TSImportType[80,99]
          source: Literal[87,96] value="./a3.ts" raw="\"./a3.ts\""
          qualifier: Identifier[98,99] name="T"
    returnType: TSTypeAnnotation[100,121]
      typeAnnotation: TSImportType[102,121]
        source: Literal[109,118] value="./a4.ts" raw="\"./a4.ts\""
        qualifier: Identifier[120,121] name="T"
    body: BlockStatement[122,135]
      body: ReturnStatement[124,133]
        argument: Identifier[131,132] name="x"
  body[3]: TSInterfaceDeclaration[136,175]
    id: Identifier[146,148] name="I5"
    body: TSInterfaceBody[149,175]
      body: TSPropertySignature[151,173]
        key: Identifier[151,152] name="p"
        typeAnnotation: TSTypeAnnotation[152,173]
          typeAnnotation: TSImportType[154,173]
            source: Literal[161,170] value="./a5.ts" raw="\"./a5.ts\""
            qualifier: Identifier[172,173] name="T"
  body[4]: VariableDeclaration[176,214] declare kind="const"
    declarations: VariableDeclarator[190,213]
      id: Identifier[190,213] name="d6"
        typeAnnotation: TSTypeAnnotation[192,213]
          typeAnnotation: TSImportType[194,213]
            source: Literal[201,210] value="./a6.ts" raw="\"./a6.ts\""
            qualifier: Identifier[212,213] name="T"
  body[5]: VariableDeclaration[215,262] kind="const"
    declarations: VariableDeclarator[221,261]
      id: Identifier[221,223] name="v7"
      init: TSAsExpression[226,261]
        expression: TSAsExpression[226,238]
          expression: Literal[226,227] value=1 raw="1"
          typeAnnotation: TSUnknownKeyword[231,238]
        typeAnnotation: TSImportType[242,261]
          source: Literal[249,258] value="./a7.ts" raw="\"./a7.ts\""
          qualifier: Identifier[260,261] name="T"
  body[6]: VariableDeclaration[263,306] kind="const"
    declarations: VariableDeclarator[269,305]
      id: Identifier[269,271] name="v8"
      init: TSSatisfiesExpression[274,305]
        expression: Literal[274,275] value=1 raw="1"
        typeAnnotation: TSImportType[286,305]
          source: Literal[293,302] value="./a8.ts" raw="\"./a8.ts\""
          qualifier: Identifier[304,305] name="T"
  body[7]: TSTypeAliasDeclaration[307,344]
    id: Identifier[312,314] name="A9"
    typeAnnotation: TSTypeReference[317,343]
      typeName: Identifier[317,322] name="Array"
      typeArguments: TSTypeParameterInstantiation[322,343]
        params: TSImportType[323,342]
          source: Literal[330,339] value="./a9.ts" raw="\"./a9.ts\""
          qualifier: Identifier[341,342] name="T"
  body[8]: TSTypeAliasDeclaration[345,386]
    id: Identifier[350,353] name="A10"
    typeAnnotation: TSUnionType[356,385]
      types[0]: TSStringKeyword[356,362]
      types[1]: TSImportType[365,385]
        source: Literal[372,382] value="./a10.ts" raw="\"./a10.ts\""
        qualifier: Identifier[384,385] name="T"
  body[9]: TSTypeAliasDeclaration[387,419]
    id: Identifier[392,395] name="A11"
    typeAnnotation: TSImportType[398,418]
      source: Literal[405,415] value="./a11.ts" raw="\"./a11.ts\""
      qualifier: Identifier[417,418] name="T"
  body[10]: VariableDeclaration[420,455] kind="let"
    declarations: VariableDeclarator[424,454]
      id: Identifier[424,454] name="a12"
        typeAnnotation: TSTypeAnnotation[427,454]
          typeAnnotation: TSTypeQuery[429,454]
            exprName: TSImportType[436,454]
              source: Literal[443,453] value="./a12.ts" raw="\"./a12.ts\""
  body[11]: TSTypeAliasDeclaration[456,499]
    id: Identifier[461,464] name="A13"
    typeAnnotation: TSTypeOperator[467,498] operator="keyof"
      typeAnnotation: TSTypeQuery[473,498]
        exprName: TSImportType[480,498]
          source: Literal[487,497] value="./a13.ts" raw="\"./a13.ts\""
  body[12]: ClassDeclaration[500,538]
    id: Identifier[506,509] name="C14"
    body: ClassBody[510,538]
      body: PropertyDefinition[512,536] definite
        key: Identifier[512,513] name="p"
        typeAnnotation: TSTypeAnnotation[514,536]
          typeAnnotation: TSImportType[516,536]
            source: Literal[523,533] value="./a14.ts" raw="\"./a14.ts\""
            qualifier: Identifier[535,536] name="T"
  body[13]: VariableDeclaration[539,566] kind="const"
    declarations: VariableDeclarator[545,565]
      id: Identifier[545,547] name="id"
      init: ArrowFunctionExpression[550,565] expression
        typeParameters: TSTypeParameterDeclaration[550,554]
          params: TSTypeParameter[551,552]
            name: Identifier[551,552] name="T"
        params: Identifier[555,559] name="x"
          typeAnnotation: TSTypeAnnotation[556,559]
            typeAnnotation: TSTypeReference[558,559]
              typeName: Identifier[558,559] name="T"
        body: Identifier[564,565] name="x"
  body[14]: VariableDeclaration[567,607] kind="const"
    declarations: VariableDeclarator[573,606]
      id: Identifier[573,576] name="v15"
      init: CallExpression[579,606]
        callee: Identifier[579,581] name="id"
        typeArguments: TSTypeParameterInstantiation[581,603]
          params: TSImportType[582,602]
            source: Literal[589,599] value="./a15.ts" raw="\"./a15.ts\""
            qualifier: Identifier[601,602] name="T"
        arguments: Literal[604,605] value=1 raw="1"
  body[15]: TSTypeAliasDeclaration[608,653]
    id: Identifier[613,616] name="A16"
    typeParameters: TSTypeParameterDeclaration[616,648]
      params: TSTypeParameter[617,647]
        name: Identifier[617,618] name="T"
        constraint: TSImportType[627,647]
          source: Literal[634,644] value="./a16.ts" raw="\"./a16.ts\""
          qualifier: Identifier[646,647] name="T"
    typeAnnotation: TSTypeReference[651,652]
      typeName: Identifier[651,652] name="T"
  body[16]: FunctionDeclaration[654,695]
    id: Identifier[663,666] name="f17"
    params: Identifier[667,691] name="x" optional
      typeAnnotation: TSTypeAnnotation[669,691]
        typeAnnotation: TSImportType[671,691]
          source: Literal[678,688] value="./a17.ts" raw="\"./a17.ts\""
          qualifier: Identifier[690,691] name="T"
    body: BlockStatement[693,695]
  body[17]: VariableDeclaration[696,738] kind="const"
    declarations: VariableDeclarator[702,737]
      id: Identifier[702,705] name="f18"
      init: ArrowFunctionExpression[708,737] expression
        returnType: TSTypeAnnotation[710,732]
          typeAnnotation: TSImportType[712,732]
            source: Literal[719,729] value="./a18.ts" raw="\"./a18.ts\""
            qualifier: Identifier[731,732] name="T"
        body: Literal[736,737] value=1 raw="1"
  body[18]: VariableDeclaration[739,776] kind="let"
    declarations: VariableDeclarator[743,775]
      id: Identifier[743,775] name="a19"
        typeAnnotation: TSTypeAnnotation[746,775]
          typeAnnotation: TSTypeLiteral[748,775]
            members: TSPropertySignature[750,773]
              key: Identifier[750,751] name="p"
              typeAnnotation: TSTypeAnnotation[751,773]
                typeAnnotation: TSImportType[753,773]
                  source: Literal[760,770] value="./a19.ts" raw="\"./a19.ts\""
                  qualifier: Identifier[772,773] name="T"
  body[19]: VariableDeclaration[777,809] kind="let"
    declarations: VariableDeclarator[781,808]
      id: Identifier[781,808] name="a20"
        typeAnnotation: TSTypeAnnotation[784,808]
          typeAnnotation: TSTupleType[786,808]
            elementTypes: TSImportType[787,807]
              source: Literal[794,804] value="./a20.ts" raw="\"./a20.ts\""
              qualifier: Identifier[806,807] name="T"
  body[20]: VariableDeclaration[810,866] kind="let"
    declarations: VariableDeclarator[814,865]
      id: Identifier[814,817] name="a21"
      init: ArrowFunctionExpression[820,865] expression
        typeParameters: TSTypeParameterDeclaration[820,858]
          params: TSTypeParameter[821,857] const
            name: Identifier[827,828] name="T"
            constraint: TSImportType[837,857]
              source: Literal[844,854] value="./a21.ts" raw="\"./a21.ts\""
              qualifier: Identifier[856,857] name="T"
        body: Literal[864,865] value=1 raw="1"
  body[21]: VariableDeclaration[867,903] kind="const"
    declarations: VariableDeclarator[873,902]
      id: Identifier[873,875] name="o1"
      init: ObjectExpression[878,902]
        properties: Property[880,900] kind="init"
          key: Identifier[880,881] name="k"
          value: ImportExpression[883,900]
            source: Literal[890,899] value="./v1.ts" raw="\"./v1.ts\""
  body[22]: VariableDeclaration[904,960] kind="const"
    declarations: VariableDeclarator[910,959]
      id: Identifier[910,912] name="c2"
      init: ConditionalExpression[915,959]
        test: BinaryExpression[915,932] operator=">"
          left: CallExpression[915,928]
            callee: MemberExpression[915,926]
              object: Identifier[915,919] name="Math"
              property: Identifier[920,926] name="random"
          right: Literal[931,932] value=2 raw="2"
        consequent: Literal[935,939] raw="null"
        alternate: ImportExpression[942,959]
          source: Literal[949,958] value="./v2.ts" raw="\"./v2.ts\""
  body[23]: VariableDeclaration[961,997] kind="const"
    declarations: VariableDeclarator[967,996]
      id: Identifier[967,969] name="t3"
      init: UnaryExpression[972,996] prefix operator="typeof"
        argument: ImportExpression[979,996]
          source: Literal[986,995] value="./v3.ts" raw="\"./v3.ts\""
  body[24]: LabeledStatement[998,1024]
    label: Identifier[998,1004] name="label4"
    body: ExpressionStatement[1006,1024]
      expression: ImportExpression[1006,1023]
        source: Literal[1013,1022] value="./v4.ts" raw="\"./v4.ts\""
  body[25]: SwitchStatement[1025,1066]
    discriminant: Literal[1033,1034] value=1 raw="1"
    cases: SwitchCase[1038,1064]
      test: Literal[1043,1044] value=1 raw="1"
      consequent: ExpressionStatement[1046,1064]
        expression: ImportExpression[1046,1063]
          source: Literal[1053,1062] value="./v5.ts" raw="\"./v5.ts\""
  body[26]: VariableDeclaration[1067,1116] kind="const"
    declarations: VariableDeclarator[1073,1115]
      id: Identifier[1073,1075] name="p6"
      init: TSAsExpression[1078,1115]
        expression: ImportExpression[1078,1095]
          source: Literal[1085,1094] value="./v6.ts" raw="\"./v6.ts\""
        typeAnnotation: TSTypeReference[1099,1115]
          typeName: Identifier[1099,1106] name="Promise"
          typeArguments: TSTypeParameterInstantiation[1106,1115]
            params: TSUnknownKeyword[1107,1114]
  body[27]: VariableDeclaration[1117,1179] kind="const"
    declarations: VariableDeclarator[1123,1178]
      id: Identifier[1123,1125] name="a7"
      init: CallExpression[1128,1178]
        callee: MemberExpression[1128,1135]
          object: ArrayExpression[1128,1131]
            elements: Literal[1129,1130] value=1 raw="1"
          property: Identifier[1132,1135] name="map"
        arguments: ArrowFunctionExpression[1136,1177] expression
          returnType: TSTypeAnnotation[1138,1156]
            typeAnnotation: TSTypeReference[1140,1156]
              typeName: Identifier[1140,1147] name="Promise"
              typeArguments: TSTypeParameterInstantiation[1147,1156]
                params: TSUnknownKeyword[1148,1155]
          body: ImportExpression[1160,1177]
            source: Literal[1167,1176] value="./v7.ts" raw="\"./v7.ts\""
  body[28]: ExpressionStatement[1180,1203]
    expression: UnaryExpression[1180,1202] prefix operator="void"
      argument: ImportExpression[1185,1202]
        source: Literal[1192,1201] value="./v8.ts" raw="\"./v8.ts\""
  body[29]: VariableDeclaration[1204,1235] kind="const"
    declarations: VariableDeclarator[1210,1234]
      id: Identifier[1210,1212] name="l9"
      init: ArrayExpression[1215,1234]
        elements: ImportExpression[1216,1233]
          source: Literal[1223,1232] value="./v9.ts" raw="\"./v9.ts\""
  body[30]: VariableDeclaration[1236,1272] kind="const"
    declarations: VariableDeclarator[1242,1271]
      id: Identifier[1242,1245] name="u10"
      init: SequenceExpression[1249,1270]
        expressions[0]: Literal[1249,1250] value=0 raw="0"
        expressions[1]: ImportExpression[1252,1270]
          source: Literal[1259,1269] value="./v10.ts" raw="\"./v10.ts\""
  body[31]: VariableDeclaration[1273,1301] kind="let"
    declarations: VariableDeclarator[1277,1300]
      id: Identifier[1277,1300] name="a22"
        typeAnnotation: TSTypeAnnotation[1280,1300]
          typeAnnotation: TSImportType[1282,1300]
            source: Literal[1289,1299] value="./a22.ts" raw="\"./a22.ts\""
  body[32]: TSTypeAliasDeclaration[1302,1332]
    id: Identifier[1307,1310] name="A23"
    typeAnnotation: TSImportType[1313,1331]
      source: Literal[1320,1330] value="./a23.ts" raw="\"./a23.ts\""
  body[33]: VariableDeclaration[1333,1380] kind="const"
    declarations: VariableDeclarator[1339,1379]
      id: Identifier[1339,1342] name="w24"
      init: TSAsExpression[1345,1379]
        expression: TSAsExpression[1345,1357]
          expression: Literal[1345,1346] value=1 raw="1"
          typeAnnotation: TSUnknownKeyword[1350,1357]
        typeAnnotation: TSImportType[1361,1379]
          source: Literal[1368,1378] value="./a24.ts" raw="\"./a24.ts\""
  body[34]: VariableDeclaration[1381,1413] kind="let"
    declarations[0]: VariableDeclarator[1385,1398]
      id: Identifier[1385,1398] name="type"
        typeAnnotation: TSTypeAnnotation[1389,1398]
          typeAnnotation: TSUnknownKeyword[1391,1398]
    declarations[1]: VariableDeclarator[1400,1412]
      id: Identifier[1400,1412] name="A25"
        typeAnnotation: TSTypeAnnotation[1403,1412]
          typeAnnotation: TSUnknownKeyword[1405,1412]
  body[35]: ExpressionStatement[1414,1418]
    expression: Identifier[1414,1418] name="type"
  body[36]: ExpressionStatement[1419,1444]
    expression: AssignmentExpression[1419,1443] operator="="
      left: Identifier[1419,1422] name="A25"
      right: ImportExpression[1425,1443]
        source: Literal[1432,1442] value="./v11.ts" raw="\"./v11.ts\""
  body[37]: ExpressionStatement[1445,1479]
    expression: CallExpression[1445,1478]
      callee: MemberExpression[1445,1468]
        object: ImportExpression[1445,1463]
          source: Literal[1452,1462] value="./v12.ts" raw="\"./v12.ts\""
        property: Identifier[1464,1468] name="then"
      arguments: ArrowFunctionExpression[1469,1477]
        body: BlockStatement[1475,1477]
  body[38]: VariableDeclaration[1480,1527] kind="const"
    declarations: VariableDeclarator[1486,1526]
      id: Identifier[1486,1489] name="w13"
      init: CallExpression[1492,1526]
        callee: MemberExpression[1492,1516]
          object: ImportExpression[1492,1510]
            source: Literal[1499,1509] value="./v13.ts" raw="\"./v13.ts\""
          property: Identifier[1511,1516] name="catch"
        arguments: ArrowFunctionExpression[1517,1525]
          body: BlockStatement[1523,1525]
  body[39]: VariableDeclaration[1528,1573] kind="const"
    declarations: VariableDeclarator[1534,1572]
      id: Identifier[1534,1537] name="w14"
      init: ConditionalExpression[1540,1572]
        test: Literal[1540,1544] value=true raw="true"
        consequent: ImportExpression[1547,1565]
          source: Literal[1554,1564] value="./v14.ts" raw="\"./v14.ts\""
        alternate: Literal[1568,1572] raw="null"
  body[40]: VariableDeclaration[1574,1614] kind="const"
    declarations: VariableDeclarator[1580,1613]
      id: Identifier[1580,1583] name="w15"
      init: BinaryExpression[1587,1612] operator="=="
        left: Identifier[1587,1590] name="x15"
        right: ImportExpression[1594,1612]
          source: Literal[1601,1611] value="./v15.ts" raw="\"./v15.ts\""
  body[41]: VariableDeclaration[1615,1623] kind="var"
    declarations: VariableDeclarator[1619,1622]
      id: Identifier[1619,1622] name="x15"
  body[42]: VariableDeclaration[1624,1640] kind="let"
    declarations: VariableDeclarator[1628,1639]
      id: Identifier[1628,1639] name="as"
        typeAnnotation: TSTypeAnnotation[1630,1639]
          typeAnnotation: TSUnknownKeyword[1632,1639]
  body[43]: ExpressionStatement[1641,1643]
    expression: Identifier[1641,1643] name="as"
  body[44]: ExpressionStatement[1644,1663]
    expression: ImportExpression[1644,1662]
      source: Literal[1651,1661] value="./v16.ts" raw="\"./v16.ts\""
  body[45]: VariableDeclaration[1664,1697] kind="const"
    declarations: VariableDeclarator[1670,1696]
      id: Identifier[1670,1673] name="w17"
      init: MemberExpression[1676,1696]
        object: ImportExpression[1676,1694]
          source: Literal[1683,1693] value="./v17.ts" raw="\"./v17.ts\""
        property: Identifier[1695,1696] name="y"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
let a1: import("./a1.ts").T;
type A2 = typeof import("./a2.ts");
function f3(x: import("./a3.ts").T): import("./a4.ts").T {
  return x;
}
interface I5 {
  p: import("./a5.ts").T;
}
declare const d6: import("./a6.ts").T;
const v7 = 1 as unknown as import("./a7.ts").T;
const v8 = 1 satisfies import("./a8.ts").T;
type A9 = Array<import("./a9.ts").T>;
type A10 = string | import("./a10.ts").T;
type A11 = import("./a11.ts").T;
let a12: typeof import("./a12.ts");
type A13 = keyof typeof import("./a13.ts");
class C14 {
  p!: import("./a14.ts").T;
}
const id = <T>(x: T) => x;
const v15 = id<import("./a15.ts").T>(1);
type A16<T extends import("./a16.ts").T> = T;
function f17(x?: import("./a17.ts").T) {}
const f18 = (): import("./a18.ts").T => 1;
let a19: { p: import("./a19.ts").T };
let a20: [import("./a20.ts").T];
let a21 = <const T extends import("./a21.ts").T>() => 1;
const o1 = { k: import("./v1.ts") };
const c2 = Math.random() > 2 ? null : import("./v2.ts");
const t3 = typeof import("./v3.ts");
label4: import("./v4.ts");
switch (1) {
  case 1:
    import("./v5.ts");
}
const p6 = import("./v6.ts") as Promise<unknown>;
const a7 = [1].map((): Promise<unknown> => import("./v7.ts"));
void import("./v8.ts");
const l9 = [import("./v9.ts")];
const u10 = (0, import("./v10.ts"));
let a22: import("./a22.ts");
type A23 = import("./a23.ts");
const w24 = 1 as unknown as import("./a24.ts");
let type: unknown, A25: unknown;
type;
A25 = import("./v11.ts");
import("./v12.ts").then(() => {});
const w13 = import("./v13.ts").catch(() => {});
const w14 = true ? import("./v14.ts") : null;
const w15 = x15 == import("./v15.ts");
var x15;
let as: unknown;
as;
import("./v16.ts");
const w17 = import("./v17.ts").y;
```

## prints {"typescript":true,"mode":"minify"}: code

```
let a1:import("./a1.ts").T;type A2=typeof import("./a2.ts");function f3(x:import("./a3.ts").T):import("./a4.ts").T{return x}interface I5{p:import("./a5.ts").T}declare const d6:import("./a6.ts").T;const v7=1 as unknown as import("./a7.ts").T;const v8=1 satisfies import("./a8.ts").T;type A9=Array<import("./a9.ts").T>;type A10=string|import("./a10.ts").T;type A11=import("./a11.ts").T;let a12:typeof import("./a12.ts");type A13=keyof typeof import("./a13.ts");class C14{p!:import("./a14.ts").T}const id=<T>(x:T)=>x;const v15=id<import("./a15.ts").T>(1);type A16<T extends import("./a16.ts").T>=T;function f17(x?:import("./a17.ts").T){}const f18=():import("./a18.ts").T=>1;let a19:{p:import("./a19.ts").T};let a20:[import("./a20.ts").T];let a21=<const T extends import("./a21.ts").T>()=>1;const o1={k:import("./v1.ts")};const c2=Math.random()>2?null:import("./v2.ts");const t3=typeof import("./v3.ts");label4:import("./v4.ts");switch(1){case 1:import("./v5.ts")}const p6=import("./v6.ts")as Promise<unknown>;const a7=[1].map(():Promise<unknown>=>import("./v7.ts"));void import("./v8.ts");const l9=[import("./v9.ts")];const u10=(0,import("./v10.ts"));let a22:import("./a22.ts");type A23=import("./a23.ts");const w24=1 as unknown as import("./a24.ts");let type:unknown,A25:unknown;type;A25=import("./v11.ts");import("./v12.ts").then(()=>{});const w13=import("./v13.ts").catch(()=>{});const w14=true?import("./v14.ts"):null;const w15=x15==import("./v15.ts");var x15;let as:unknown;as;import("./v16.ts");const w17=import("./v17.ts").y;
```
