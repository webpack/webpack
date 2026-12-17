## tokenizes: tokens

```
if[5,7] ([8,9] name[9,10] ==/!=/===/!==[11,14] num[15,16] )[16,17] name[18,29] ([29,30] )[30,31] ;[31,32] comment[33,46|35,46|33,35]// else[47,51] if[52,54] ([55,56] name[56,57] ==/!=/===/!==[58,61] num[62,63] )[63,64] name[65,80] ([80,81] )[81,82] ;[82,83] comment[84,97|86,97|84,86]// else[98,102] if[103,105] ([106,107] name[107,108] ==/!=/===/!==[109,112] num[113,114] )[114,115] name[116,131] ([131,132] )[132,133] ;[133,134] comment[135,148|137,148|135,137]// if[155,157] ([158,159] name[159,160] ==/!=/===/!==[161,164] num[165,166] )[166,167] name[168,179] ([179,180] )[180,181] ;[181,182] comment[183,199|185,197|183,185]/* else[200,204] if[205,207] ([208,209] name[209,210] ==/!=/===/!==[211,214] num[215,216] )[216,217] name[218,233] ([233,234] )[234,235] ;[235,236] comment[237,253|239,251|237,239]/* else[254,258] if[259,261] ([262,263] name[263,264] ==/!=/===/!==[265,268] num[269,270] )[270,271] name[272,287] ([287,288] )[288,289] ;[289,290] comment[291,307|293,305|291,293]/* if[314,316] ([317,318] name[318,319] ==/!=/===/!==[320,323] num[324,325] )[325,326] name[327,331] ;[331,332] comment[333,346|335,346|333,335]// else[347,351] if[352,354] ([355,356] name[356,357] ==/!=/===/!==[358,361] num[362,363] )[363,364] name[365,369] ;[369,370] comment[371,384|373,384|371,373]// else[385,389] if[390,392] ([393,394] name[394,395] ==/!=/===/!==[396,399] num[400,401] )[401,402] name[403,407] ;[407,408] comment[409,422|411,422|409,411]// if[429,431] ([432,433] name[433,434] ==/!=/===/!==[435,438] num[439,440] )[440,441] name[442,446] ;[446,447] comment[448,464|450,462|448,450]/* else[465,469] if[470,472] ([473,474] name[474,475] ==/!=/===/!==[476,479] num[480,481] )[481,482] name[483,487] ;[487,488] comment[489,505|491,503|489,491]/* else[506,510] if[511,513] ([514,515] name[515,516] ==/!=/===/!==[517,520] num[521,522] )[522,523] name[524,528] ;[528,529] comment[530,546|532,544|530,532]/* if[553,555] ([556,557] name[557,558] ==/!=/===/!==[559,562] num[563,564] )[564,565] name[566,630] ;[630,631] comment[632,645|634,645|632,634]// else[646,650] if[651,653] ([654,655] name[655,656] ==/!=/===/!==[657,660] num[661,662] )[662,663] name[664,728] ;[728,729] comment[730,743|732,743|730,732]// else[744,748] if[749,751] ([752,753] name[753,754] ==/!=/===/!==[755,758] num[759,760] )[760,761] name[762,826] ;[826,827] comment[828,841|830,841|828,830]// function[843,851] name[852,853] ([853,854] )[854,855] {[856,857] if[860,862] ([863,864] name[864,865] )[865,866] return[867,873] ;[873,874] comment[875,891|877,889|875,877]/* else[894,898] return[899,905] num[906,907] ;[907,908] if[912,914] ([915,916] name[916,917] )[917,918] return[919,925] num[926,927] ;[927,928] comment[929,945|931,943|929,931]/* else[948,952] return[953,959] num[960,961] ;[961,962] if[966,968] ([969,970] name[970,971] )[971,972] throw[973,978] name[979,980] ;[980,981] comment[982,998|984,996|982,984]/* else[1001,1005] return[1006,1012] num[1013,1014] ;[1014,1015] if[1019,1021] ([1022,1023] name[1023,1024] )[1024,1025] var[1026,1029] name[1030,1031] =[1032,1033] num[1034,1035] ;[1035,1036] comment[1037,1053|1039,1051|1037,1039]/* else[1056,1060] return[1061,1067] num[1068,1069] ;[1069,1070] if[1074,1076] ([1077,1078] name[1078,1079] )[1079,1080] if[1081,1083] ([1084,1085] name[1085,1086] )[1086,1087] ;[1087,1088] comment[1089,1105|1091,1103|1089,1091]/* else[1108,1112] return[1113,1119] num[1120,1121] ;[1121,1122] }[1123,1124] end=1125
```

## parses: tree

```
Program[0,1125] sourceType="module"
  body[0]: IfStatement[5,134]
    test: BinaryExpression[9,16] operator="==="
      left: Identifier[9,10] name="a"
      right: Literal[15,16] value=0 raw="0"
    consequent: ExpressionStatement[18,32]
      expression: CallExpression[18,31]
        callee: Identifier[18,29] name="doSomething"
    alternate: IfStatement[52,134]
      test: BinaryExpression[56,63] operator="==="
        left: Identifier[56,57] name="a"
        right: Literal[62,63] value=1 raw="1"
      consequent: ExpressionStatement[65,83]
        expression: CallExpression[65,82]
          callee: Identifier[65,80] name="doSomethingElse"
      alternate: IfStatement[103,134]
        test: BinaryExpression[107,114] operator="==="
          left: Identifier[107,108] name="a"
          right: Literal[113,114] value=2 raw="2"
        consequent: ExpressionStatement[116,134]
          expression: CallExpression[116,133]
            callee: Identifier[116,131] name="doSomethingElse"
  body[1]: IfStatement[155,290]
    test: BinaryExpression[159,166] operator="==="
      left: Identifier[159,160] name="a"
      right: Literal[165,166] value=0 raw="0"
    consequent: ExpressionStatement[168,182]
      expression: CallExpression[168,181]
        callee: Identifier[168,179] name="doSomething"
    alternate: IfStatement[205,290]
      test: BinaryExpression[209,216] operator="==="
        left: Identifier[209,210] name="a"
        right: Literal[215,216] value=1 raw="1"
      consequent: ExpressionStatement[218,236]
        expression: CallExpression[218,235]
          callee: Identifier[218,233] name="doSomethingElse"
      alternate: IfStatement[259,290]
        test: BinaryExpression[263,270] operator="==="
          left: Identifier[263,264] name="a"
          right: Literal[269,270] value=2 raw="2"
        consequent: ExpressionStatement[272,290]
          expression: CallExpression[272,289]
            callee: Identifier[272,287] name="doSomethingElse"
  body[2]: IfStatement[314,408]
    test: BinaryExpression[318,325] operator="==="
      left: Identifier[318,319] name="a"
      right: Literal[324,325] value=0 raw="0"
    consequent: ExpressionStatement[327,332]
      expression: Identifier[327,331] name="expr"
    alternate: IfStatement[352,408]
      test: BinaryExpression[356,363] operator="==="
        left: Identifier[356,357] name="a"
        right: Literal[362,363] value=1 raw="1"
      consequent: ExpressionStatement[365,370]
        expression: Identifier[365,369] name="expr"
      alternate: IfStatement[390,408]
        test: BinaryExpression[394,401] operator="==="
          left: Identifier[394,395] name="a"
          right: Literal[400,401] value=2 raw="2"
        consequent: ExpressionStatement[403,408]
          expression: Identifier[403,407] name="expr"
  body[3]: IfStatement[429,529]
    test: BinaryExpression[433,440] operator="==="
      left: Identifier[433,434] name="a"
      right: Literal[439,440] value=0 raw="0"
    consequent: ExpressionStatement[442,447]
      expression: Identifier[442,446] name="expr"
    alternate: IfStatement[470,529]
      test: BinaryExpression[474,481] operator="==="
        left: Identifier[474,475] name="a"
        right: Literal[480,481] value=1 raw="1"
      consequent: ExpressionStatement[483,488]
        expression: Identifier[483,487] name="expr"
      alternate: IfStatement[511,529]
        test: BinaryExpression[515,522] operator="==="
          left: Identifier[515,516] name="a"
          right: Literal[521,522] value=2 raw="2"
        consequent: ExpressionStatement[524,529]
          expression: Identifier[524,528] name="expr"
  body[4]: IfStatement[553,827]
    test: BinaryExpression[557,564] operator="==="
      left: Identifier[557,558] name="a"
      right: Literal[563,564] value=0 raw="0"
    consequent: ExpressionStatement[566,631]
      expression: Identifier[566,630] name="looooooooooooooooooooooooooooooooooooooooooooooooooooooooooooong"
    alternate: IfStatement[651,827]
      test: BinaryExpression[655,662] operator="==="
        left: Identifier[655,656] name="a"
        right: Literal[661,662] value=1 raw="1"
      consequent: ExpressionStatement[664,729]
        expression: Identifier[664,728] name="looooooooooooooooooooooooooooooooooooooooooooooooooooooooooooong"
      alternate: IfStatement[749,827]
        test: BinaryExpression[753,760] operator="==="
          left: Identifier[753,754] name="a"
          right: Literal[759,760] value=2 raw="2"
        consequent: ExpressionStatement[762,827]
          expression: Identifier[762,826] name="looooooooooooooooooooooooooooooooooooooooooooooooooooooooooooong"
  body[5]: FunctionDeclaration[843,1124]
    id: Identifier[852,853] name="a"
    body: BlockStatement[856,1124]
      body[0]: IfStatement[860,908]
        test: Identifier[864,865] name="a"
        consequent: ReturnStatement[867,874]
        alternate: ReturnStatement[899,908]
          argument: Literal[906,907] value=2 raw="2"
      body[1]: IfStatement[912,962]
        test: Identifier[916,917] name="a"
        consequent: ReturnStatement[919,928]
          argument: Literal[926,927] value=1 raw="1"
        alternate: ReturnStatement[953,962]
          argument: Literal[960,961] value=2 raw="2"
      body[2]: IfStatement[966,1015]
        test: Identifier[970,971] name="a"
        consequent: ThrowStatement[973,981]
          argument: Identifier[979,980] name="e"
        alternate: ReturnStatement[1006,1015]
          argument: Literal[1013,1014] value=2 raw="2"
      body[3]: IfStatement[1019,1070]
        test: Identifier[1023,1024] name="a"
        consequent: VariableDeclaration[1026,1036] kind="var"
          declarations: VariableDeclarator[1030,1035]
            id: Identifier[1030,1031] name="a"
            init: Literal[1034,1035] value=1 raw="1"
        alternate: ReturnStatement[1061,1070]
          argument: Literal[1068,1069] value=2 raw="2"
      body[4]: IfStatement[1074,1122]
        test: Identifier[1078,1079] name="a"
        consequent: IfStatement[1081,1122]
          test: Identifier[1085,1086] name="b"
          consequent: EmptyStatement[1087,1088]
          alternate: ReturnStatement[1113,1122]
            argument: Literal[1120,1121] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
if (a === 0) doSomething(); else if (a === 1) doSomethingElse(); else if (
  a === 2
) doSomethingElse();
if (a === 0) doSomething(); else if (a === 1) doSomethingElse(); else if (
  a === 2
) doSomethingElse();
if (a === 0) expr; else if (a === 1) expr; else if (a === 2) expr;
if (a === 0) expr; else if (a === 1) expr; else if (a === 2) expr;
if (
  a === 0
) looooooooooooooooooooooooooooooooooooooooooooooooooooooooooooong; else if (
  a === 1
) looooooooooooooooooooooooooooooooooooooooooooooooooooooooooooong; else if (
  a === 2
) looooooooooooooooooooooooooooooooooooooooooooooooooooooooooooong;
function a() {
  if (a) return; else return 2;

  if (a) return 1; else return 2;

  if (a) throw e; else return 2;

  if (a) var a = 1; else return 2;

  if (a) if (b) ; else return 2;
}
```

## prints {"mode":"minify"}: code

```
if(a===0)doSomething();else if(a===1)doSomethingElse();else if(a===2)doSomethingElse();if(a===0)doSomething();else if(a===1)doSomethingElse();else if(a===2)doSomethingElse();if(a===0)expr;else if(a===1)expr;else if(a===2)expr;if(a===0)expr;else if(a===1)expr;else if(a===2)expr;if(a===0)looooooooooooooooooooooooooooooooooooooooooooooooooooooooooooong;else if(a===1)looooooooooooooooooooooooooooooooooooooooooooooooooooooooooooong;else if(a===2)looooooooooooooooooooooooooooooooooooooooooooooooooooooooooooong;function a(){if(a)return;else return 2;if(a)return 1;else return 2;if(a)throw e;else return 2;if(a)var a=1;else return 2;if(a)if(b);else return 2}
```

## prints {"mode":"copy"}: code

```
     if (a === 0) doSomething(); // comment A1
else if (a === 1) doSomethingElse(); // comment B1
else if (a === 2) doSomethingElse(); // comment C1

     if (a === 0) doSomething(); /* comment A2 */
else if (a === 1) doSomethingElse(); /* comment B2 */
else if (a === 2) doSomethingElse(); /* comment C2 */

     if (a === 0) expr; // comment A3
else if (a === 1) expr; // comment B3
else if (a === 2) expr; // comment C3

     if (a === 0) expr; /* comment A4 */
else if (a === 1) expr; /* comment B4 */
else if (a === 2) expr; /* comment C4 */

     if (a === 0) looooooooooooooooooooooooooooooooooooooooooooooooooooooooooooong; // comment A5
else if (a === 1) looooooooooooooooooooooooooooooooooooooooooooooooooooooooooooong; // comment B5
else if (a === 2) looooooooooooooooooooooooooooooooooooooooooooooooooooooooooooong; // comment C5

function a() {
  if (a) return; /* comment 6a */
  else return 2;

  if (a) return 1; /* comment 6b */
  else return 2;

  if (a) throw e; /* comment 6d */
  else return 2;

  if (a) var a = 1; /* comment 6e */
  else return 2;

  if (a) if (b); /* comment 6f */
  else return 2;
}

```
