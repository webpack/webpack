## tokenizes: tokens

```
name[0,8] =[9,10] comment[13,23|15,23|13,15]// string[26,32|27,31]="some" +/-[33,34] string[35,41|36,40]="long" +/-[42,43] string[44,52|45,51]="string" ;[52,53] name[55,63] =[64,65] comment[68,78|70,78|68,70]// string[82,88|83,87]="some" +/-[89,90] string[91,97|92,96]="long" +/-[98,99] string[100,108|101,107]="string" ;[108,109] name[111,119] =[120,121] comment[125,135|127,135|125,127]// string[139,145|140,144]="some" +/-[146,147] string[148,154|149,153]="long" +/-[155,156] string[157,165|158,164]="string" ;[165,166] name[168,176] =[177,178] comment[181,194|183,192|181,183]/* string[197,203|198,202]="some" +/-[204,205] string[206,212|207,211]="long" +/-[213,214] string[215,223|216,222]="string" ;[223,224] name[226,234] =[235,236] comment[239,264|241,262|239,241]/* string[267,273|268,272]="some" +/-[274,275] string[276,282|277,281]="long" +/-[283,284] string[285,293|286,292]="string" ;[293,294] name[296,304] =[305,306] comment[309,321|311,319|309,311]/* string[322,328|323,327]="some" +/-[329,330] string[331,337|332,336]="long" +/-[338,339] string[340,348|341,347]="string" +/-[349,350] string[351,357|352,356]="some" +/-[358,359] string[360,366|361,365]="long" +/-[367,368] string[369,377|370,376]="string" +/-[378,379] string[380,386|381,385]="some" +/-[387,388] string[389,395|390,394]="long" +/-[396,397] string[398,406|399,405]="string" +/-[407,408] string[409,415|410,414]="some" +/-[416,417] string[418,424|419,423]="long" +/-[425,426] string[427,435|428,434]="string" ;[435,436] name[438,446] =[447,448] comment[449,460|451,460|449,451]// comment[463,474|465,474|463,465]// string[477,483|478,482]="some" +/-[484,485] string[486,492|487,491]="long" +/-[493,494] string[495,503|496,502]="string" ;[503,504] name[506,514] =[515,516] comment[517,527|519,527|517,519]// string[530,536|531,535]="some" +/-[537,538] string[539,545|540,544]="long" +/-[546,547] string[548,556|549,555]="string" ;[556,557] name[559,567] =[568,569] comment[572,582|574,582|572,574]// string[585,591|586,590]="some" +/-[592,593] string[594,600|595,599]="long" +/-[601,602] string[603,611|604,610]="string" ;[611,612] var[614,617] name[618,626] =[627,628] comment[631,641|633,641|631,633]// string[645,651|646,650]="some" +/-[652,653] string[654,660|655,659]="long" +/-[661,662] string[663,671|664,670]="string" ;[671,672] var[674,677] name[678,686] =[687,688] comment[692,702|694,702|692,694]// string[706,712|707,711]="some" +/-[713,714] string[715,721|716,720]="long" +/-[722,723] string[724,732|725,731]="string" ;[732,733] var[735,738] name[739,747] =[748,749] comment[752,765|754,763|752,754]/* string[768,774|769,773]="some" +/-[775,776] string[777,783|778,782]="long" +/-[784,785] string[786,794|787,793]="string" ;[794,795] var[797,800] name[801,809] =[810,811] comment[814,839|816,837|814,816]/* string[842,848|843,847]="some" +/-[849,850] string[851,857|852,856]="long" +/-[858,859] string[860,868|861,867]="string" ;[868,869] var[871,874] name[875,883] =[884,885] comment[888,900|890,898|888,890]/* string[901,907|902,906]="some" +/-[908,909] string[910,916|911,915]="long" +/-[917,918] string[919,927|920,926]="string" +/-[928,929] string[930,936|931,935]="some" +/-[937,938] string[939,945|940,944]="long" +/-[946,947] string[948,956|949,955]="string" +/-[957,958] string[959,965|960,964]="some" +/-[966,967] string[968,974|969,973]="long" +/-[975,976] string[977,985|978,984]="string" +/-[986,987] string[988,994|989,993]="some" +/-[995,996] string[997,1003|998,1002]="long" +/-[1004,1005] string[1006,1014|1007,1013]="string" ;[1014,1015] var[1017,1020] name[1021,1029] =[1030,1031] comment[1032,1043|1034,1043|1032,1034]// comment[1046,1057|1048,1057|1046,1048]// string[1060,1066|1061,1065]="some" +/-[1067,1068] string[1069,1075|1070,1074]="long" +/-[1076,1077] string[1078,1086|1079,1085]="string" ;[1086,1087] var[1089,1092] name[1093,1101] =[1102,1103] comment[1104,1114|1106,1114|1104,1106]// string[1117,1123|1118,1122]="some" +/-[1124,1125] string[1126,1132|1127,1131]="long" +/-[1133,1134] string[1135,1143|1136,1142]="string" ;[1143,1144] end=1145
```

## parses: tree

```
Program[0,1145] sourceType="module"
  body[0]: ExpressionStatement[0,53]
    expression: AssignmentExpression[0,52] operator="="
      left: Identifier[0,8] name="fnString"
      right: BinaryExpression[26,52] operator="+"
        left: BinaryExpression[26,41] operator="+"
          left: Literal[26,32] value="some" raw="'some'"
          right: Literal[35,41] value="long" raw="'long'"
        right: Literal[44,52] value="string" raw="'string'"
  body[1]: ExpressionStatement[55,109]
    expression: AssignmentExpression[55,108] operator="="
      left: Identifier[55,63] name="fnString"
      right: BinaryExpression[82,108] operator="+"
        left: BinaryExpression[82,97] operator="+"
          left: Literal[82,88] value="some" raw="'some'"
          right: Literal[91,97] value="long" raw="'long'"
        right: Literal[100,108] value="string" raw="'string'"
  body[2]: ExpressionStatement[111,166]
    expression: AssignmentExpression[111,165] operator="="
      left: Identifier[111,119] name="fnString"
      right: BinaryExpression[139,165] operator="+"
        left: BinaryExpression[139,154] operator="+"
          left: Literal[139,145] value="some" raw="'some'"
          right: Literal[148,154] value="long" raw="'long'"
        right: Literal[157,165] value="string" raw="'string'"
  body[3]: ExpressionStatement[168,224]
    expression: AssignmentExpression[168,223] operator="="
      left: Identifier[168,176] name="fnString"
      right: BinaryExpression[197,223] operator="+"
        left: BinaryExpression[197,212] operator="+"
          left: Literal[197,203] value="some" raw="'some'"
          right: Literal[206,212] value="long" raw="'long'"
        right: Literal[215,223] value="string" raw="'string'"
  body[4]: ExpressionStatement[226,294]
    expression: AssignmentExpression[226,293] operator="="
      left: Identifier[226,234] name="fnString"
      right: BinaryExpression[267,293] operator="+"
        left: BinaryExpression[267,282] operator="+"
          left: Literal[267,273] value="some" raw="'some'"
          right: Literal[276,282] value="long" raw="'long'"
        right: Literal[285,293] value="string" raw="'string'"
  body[5]: ExpressionStatement[296,436]
    expression: AssignmentExpression[296,435] operator="="
      left: Identifier[296,304] name="fnString"
      right: BinaryExpression[322,435] operator="+"
        left: BinaryExpression[322,424] operator="+"
          left: BinaryExpression[322,415] operator="+"
            left: BinaryExpression[322,406] operator="+"
              left: BinaryExpression[322,395] operator="+"
                left: BinaryExpression[322,386] operator="+"
                  left: BinaryExpression[322,377] operator="+"
                    left: BinaryExpression[322,366] operator="+"
                      left: BinaryExpression[322,357] operator="+"
                        left: BinaryExpression[322,348] operator="+"
                          left: BinaryExpression[322,337] operator="+"
                            left: Literal[322,328] value="some" raw="'some'"
                            right: Literal[331,337] value="long" raw="'long'"
                          right: Literal[340,348] value="string" raw="'string'"
                        right: Literal[351,357] value="some" raw="'some'"
                      right: Literal[360,366] value="long" raw="'long'"
                    right: Literal[369,377] value="string" raw="'string'"
                  right: Literal[380,386] value="some" raw="'some'"
                right: Literal[389,395] value="long" raw="'long'"
              right: Literal[398,406] value="string" raw="'string'"
            right: Literal[409,415] value="some" raw="'some'"
          right: Literal[418,424] value="long" raw="'long'"
        right: Literal[427,435] value="string" raw="'string'"
  body[6]: ExpressionStatement[438,504]
    expression: AssignmentExpression[438,503] operator="="
      left: Identifier[438,446] name="fnString"
      right: BinaryExpression[477,503] operator="+"
        left: BinaryExpression[477,492] operator="+"
          left: Literal[477,483] value="some" raw="'some'"
          right: Literal[486,492] value="long" raw="'long'"
        right: Literal[495,503] value="string" raw="'string'"
  body[7]: ExpressionStatement[506,557]
    expression: AssignmentExpression[506,556] operator="="
      left: Identifier[506,514] name="fnString"
      right: BinaryExpression[530,556] operator="+"
        left: BinaryExpression[530,545] operator="+"
          left: Literal[530,536] value="some" raw="'some'"
          right: Literal[539,545] value="long" raw="'long'"
        right: Literal[548,556] value="string" raw="'string'"
  body[8]: ExpressionStatement[559,612]
    expression: AssignmentExpression[559,611] operator="="
      left: Identifier[559,567] name="fnString"
      right: BinaryExpression[585,611] operator="+"
        left: BinaryExpression[585,600] operator="+"
          left: Literal[585,591] value="some" raw="'some'"
          right: Literal[594,600] value="long" raw="'long'"
        right: Literal[603,611] value="string" raw="'string'"
  body[9]: VariableDeclaration[614,672] kind="var"
    declarations: VariableDeclarator[618,671]
      id: Identifier[618,626] name="fnString"
      init: BinaryExpression[645,671] operator="+"
        left: BinaryExpression[645,660] operator="+"
          left: Literal[645,651] value="some" raw="'some'"
          right: Literal[654,660] value="long" raw="'long'"
        right: Literal[663,671] value="string" raw="'string'"
  body[10]: VariableDeclaration[674,733] kind="var"
    declarations: VariableDeclarator[678,732]
      id: Identifier[678,686] name="fnString"
      init: BinaryExpression[706,732] operator="+"
        left: BinaryExpression[706,721] operator="+"
          left: Literal[706,712] value="some" raw="'some'"
          right: Literal[715,721] value="long" raw="'long'"
        right: Literal[724,732] value="string" raw="'string'"
  body[11]: VariableDeclaration[735,795] kind="var"
    declarations: VariableDeclarator[739,794]
      id: Identifier[739,747] name="fnString"
      init: BinaryExpression[768,794] operator="+"
        left: BinaryExpression[768,783] operator="+"
          left: Literal[768,774] value="some" raw="'some'"
          right: Literal[777,783] value="long" raw="'long'"
        right: Literal[786,794] value="string" raw="'string'"
  body[12]: VariableDeclaration[797,869] kind="var"
    declarations: VariableDeclarator[801,868]
      id: Identifier[801,809] name="fnString"
      init: BinaryExpression[842,868] operator="+"
        left: BinaryExpression[842,857] operator="+"
          left: Literal[842,848] value="some" raw="'some'"
          right: Literal[851,857] value="long" raw="'long'"
        right: Literal[860,868] value="string" raw="'string'"
  body[13]: VariableDeclaration[871,1015] kind="var"
    declarations: VariableDeclarator[875,1014]
      id: Identifier[875,883] name="fnString"
      init: BinaryExpression[901,1014] operator="+"
        left: BinaryExpression[901,1003] operator="+"
          left: BinaryExpression[901,994] operator="+"
            left: BinaryExpression[901,985] operator="+"
              left: BinaryExpression[901,974] operator="+"
                left: BinaryExpression[901,965] operator="+"
                  left: BinaryExpression[901,956] operator="+"
                    left: BinaryExpression[901,945] operator="+"
                      left: BinaryExpression[901,936] operator="+"
                        left: BinaryExpression[901,927] operator="+"
                          left: BinaryExpression[901,916] operator="+"
                            left: Literal[901,907] value="some" raw="'some'"
                            right: Literal[910,916] value="long" raw="'long'"
                          right: Literal[919,927] value="string" raw="'string'"
                        right: Literal[930,936] value="some" raw="'some'"
                      right: Literal[939,945] value="long" raw="'long'"
                    right: Literal[948,956] value="string" raw="'string'"
                  right: Literal[959,965] value="some" raw="'some'"
                right: Literal[968,974] value="long" raw="'long'"
              right: Literal[977,985] value="string" raw="'string'"
            right: Literal[988,994] value="some" raw="'some'"
          right: Literal[997,1003] value="long" raw="'long'"
        right: Literal[1006,1014] value="string" raw="'string'"
  body[14]: VariableDeclaration[1017,1087] kind="var"
    declarations: VariableDeclarator[1021,1086]
      id: Identifier[1021,1029] name="fnString"
      init: BinaryExpression[1060,1086] operator="+"
        left: BinaryExpression[1060,1075] operator="+"
          left: Literal[1060,1066] value="some" raw="'some'"
          right: Literal[1069,1075] value="long" raw="'long'"
        right: Literal[1078,1086] value="string" raw="'string'"
  body[15]: VariableDeclaration[1089,1144] kind="var"
    declarations: VariableDeclarator[1093,1143]
      id: Identifier[1093,1101] name="fnString"
      init: BinaryExpression[1117,1143] operator="+"
        left: BinaryExpression[1117,1132] operator="+"
          left: Literal[1117,1123] value="some" raw="'some'"
          right: Literal[1126,1132] value="long" raw="'long'"
        right: Literal[1135,1143] value="string" raw="'string'"
```

## prints {"mode":"beautify"}: code

```
fnString = "some" + "long" + "string";

fnString = "some" + "long" + "string";

fnString = "some" + "long" + "string";

fnString = "some" + "long" + "string";

fnString = "some" + "long" + "string";

fnString =
  "some" + "long" + "string" + "some" + "long" + "string" + "some" + "long" +
  "string" +
  "some" +
  "long" +
  "string";

fnString = "some" + "long" + "string";

fnString = "some" + "long" + "string";

fnString = "some" + "long" + "string";

var fnString = "some" + "long" + "string";

var fnString = "some" + "long" + "string";

var fnString = "some" + "long" + "string";

var fnString = "some" + "long" + "string";

var fnString =
  "some" + "long" + "string" + "some" + "long" + "string" + "some" + "long" +
  "string" +
  "some" +
  "long" +
  "string";

var fnString = "some" + "long" + "string";

var fnString = "some" + "long" + "string";
```

## prints {"mode":"minify"}: code

```
fnString="some"+"long"+"string";fnString="some"+"long"+"string";fnString="some"+"long"+"string";fnString="some"+"long"+"string";fnString="some"+"long"+"string";fnString="some"+"long"+"string"+"some"+"long"+"string"+"some"+"long"+"string"+"some"+"long"+"string";fnString="some"+"long"+"string";fnString="some"+"long"+"string";fnString="some"+"long"+"string";var fnString="some"+"long"+"string";var fnString="some"+"long"+"string";var fnString="some"+"long"+"string";var fnString="some"+"long"+"string";var fnString="some"+"long"+"string"+"some"+"long"+"string"+"some"+"long"+"string"+"some"+"long"+"string";var fnString="some"+"long"+"string";var fnString="some"+"long"+"string";
```

## prints {"mode":"copy"}: code

```
fnString =
  // Comment
  'some' + 'long' + 'string';

fnString =
  // Comment

  'some' + 'long' + 'string';

fnString =

  // Comment

  'some' + 'long' + 'string';

fnString =
  /* comment */
  'some' + 'long' + 'string';

fnString =
  /**
   * multi-line
   */
  'some' + 'long' + 'string';

fnString =
  /* inline */ 'some' + 'long' + 'string' + 'some' + 'long' + 'string' + 'some' + 'long' + 'string' + 'some' + 'long' + 'string';

fnString = // Comment0
  // Comment1
  'some' + 'long' + 'string';

fnString = // Comment
  'some' + 'long' + 'string';

fnString =
  // Comment
  'some' + 'long' + 'string';

var fnString =
  // Comment

  'some' + 'long' + 'string';

var fnString =

  // Comment

  'some' + 'long' + 'string';

var fnString =
  /* comment */
  'some' + 'long' + 'string';

var fnString =
  /**
   * multi-line
   */
  'some' + 'long' + 'string';

var fnString =
  /* inline */ 'some' + 'long' + 'string' + 'some' + 'long' + 'string' + 'some' + 'long' + 'string' + 'some' + 'long' + 'string';

var fnString = // Comment0
  // Comment1
  'some' + 'long' + 'string';

var fnString = // Comment
  'some' + 'long' + 'string';

```
