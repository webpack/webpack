## tokenizes: tokens

```
const[0,5] name[6,8] =[9,10] ([11,12] name[12,13] ,[13,14] name[15,16] ,[16,17] name[18,19] comment[20,33|22,31|20,22]/* )[33,34] ;[34,35] const[36,41] name[42,45] =[46,47] ([48,49] name[49,50] ,[50,51] name[52,53] ,[53,54] name[55,56] )[56,57] comment[58,71|60,69|58,60]/* ;[71,72] const[73,78] name[79,81] =[82,83] ([84,85] name[85,86] =[87,88] name[89,90] comment[91,104|93,102|91,93]/* )[104,105] ;[105,106] const[107,112] name[113,116] =[117,118] ([119,120] name[120,121] =[122,123] name[124,125] )[125,126] comment[127,140|129,138|127,129]/* ;[140,141] ([143,144] name[144,145] ,[145,146] name[147,148] ,[148,149] name[150,151] comment[152,165|154,163|152,154]/* )[165,166] ;[166,167] ([168,169] name[169,170] ,[170,171] name[172,173] ,[173,174] name[175,176] )[176,177] comment[178,191|180,189|178,180]/* ;[191,192] ([193,194] name[194,195] ,[195,196] name[197,198] ,[198,199] name[200,201] comment[202,215|204,213|202,204]/* )[216,217] ;[217,218] ([219,220] name[220,221] ,[221,222] name[223,224] ,[224,225] name[226,227] comment[228,241|230,239|228,230]/* )[242,243] ;[243,244] ([245,246] name[246,247] =[248,249] name[250,251] comment[252,265|254,263|252,254]/* )[265,266] ;[266,267] ([268,269] name[269,270] =[271,272] name[273,274] )[274,275] comment[276,289|278,287|276,278]/* ;[289,290] ([291,292] name[292,293] =[294,295] name[296,297] comment[298,311|300,309|298,300]/* )[312,313] ;[313,314] ([315,316] name[316,317] =[318,319] name[320,321] comment[322,335|324,333|322,324]/* )[336,337] ;[337,338] ([339,340] {[340,341] name[341,342] }[342,343] =[344,345] name[346,347] comment[348,361|350,359|348,350]/* )[361,362] ;[362,363] ([364,365] {[365,366] name[366,367] }[367,368] =[369,370] name[371,372] comment[373,386|375,384|373,375]/* )[387,388] ;[388,389] ([390,391] {[391,392] name[392,393] }[393,394] =[395,396] name[397,398] comment[399,412|401,410|399,401]/* )[413,414] ;[414,415] ([417,418] name[418,421] ([421,422] )[422,423] comment[424,437|426,435|424,426]/* )[437,438] ;[438,439] ([440,441] name[441,444] ([444,445] )[445,446] )[446,447] comment[448,461|450,459|448,450]/* ;[461,462] ([463,464] name[464,467] ([467,468] )[468,469] comment[470,483|472,481|470,472]/* )[484,485] ;[485,486] ([487,488] name[488,491] ([491,492] )[492,493] comment[494,507|496,505|494,496]/* )[508,509] ;[509,510] name[512,520] =[521,522] ([523,524] name[524,525] ,[525,526] name[527,528] ,[528,529] name[530,531] comment[532,545|534,543|532,534]/* )[545,546] ;[546,547] name[548,556] =[557,558] ([559,560] name[560,561] ,[561,562] name[563,564] ,[564,565] name[566,567] )[567,568] comment[569,582|571,580|569,571]/* ;[582,583] name[584,592] =[593,594] ([595,596] name[596,597] =[598,599] name[600,601] comment[602,615|604,613|602,604]/* )[615,616] ;[616,617] name[618,619] =[620,621] name[622,623] =[624,625] ([626,627] name[627,628] =[629,630] name[631,632] comment[633,646|635,644|633,635]/* )[646,647] ;[647,648] name[649,652] .[652,653] name[653,654] =[655,656] ([657,658] name[658,659] =[660,661] name[662,663] comment[664,677|666,675|664,666]/* )[677,678] ;[678,679] name[680,688] =[689,690] ([691,692] ([692,693] name[693,694] =[695,696] name[697,698] )[698,699] comment[700,713|702,711|700,702]/* )[713,714] ;[714,715] function[717,725] name[726,727] ([727,728] )[728,729] {[730,731] return[734,740] ([741,742] name[742,743] ,[743,744] name[745,746] ,[746,747] name[748,749] comment[750,763|752,761|750,752]/* )[763,764] ;[764,765] return[768,774] ([775,776] name[776,777] ,[777,778] name[779,780] ,[780,781] name[782,783] )[783,784] comment[785,798|787,796|785,787]/* ;[798,799] return[802,808] ([809,810] name[810,811] =[812,813] name[814,815] comment[816,829|818,827|816,818]/* )[829,830] ;[830,831] }[832,833] end=834
```

## parses: tree

```
Program[0,834] sourceType="module"
  body[0]: VariableDeclaration[0,35] kind="const"
    declarations: VariableDeclarator[6,34]
      id: Identifier[6,8] name="x1"
      init: SequenceExpression[12,19]
        expressions[0]: Identifier[12,13] name="a"
        expressions[1]: Identifier[15,16] name="b"
        expressions[2]: Identifier[18,19] name="c"
  body[1]: VariableDeclaration[36,72] kind="const"
    declarations: VariableDeclarator[42,57]
      id: Identifier[42,45] name="x12"
      init: SequenceExpression[49,56]
        expressions[0]: Identifier[49,50] name="a"
        expressions[1]: Identifier[52,53] name="b"
        expressions[2]: Identifier[55,56] name="c"
  body[2]: VariableDeclaration[73,106] kind="const"
    declarations: VariableDeclarator[79,105]
      id: Identifier[79,81] name="x2"
      init: AssignmentExpression[85,90] operator="="
        left: Identifier[85,86] name="a"
        right: Identifier[89,90] name="c"
  body[3]: VariableDeclaration[107,141] kind="const"
    declarations: VariableDeclarator[113,126]
      id: Identifier[113,116] name="x22"
      init: AssignmentExpression[120,125] operator="="
        left: Identifier[120,121] name="a"
        right: Identifier[124,125] name="c"
  body[4]: ExpressionStatement[143,167]
    expression: SequenceExpression[144,151]
      expressions[0]: Identifier[144,145] name="a"
      expressions[1]: Identifier[147,148] name="b"
      expressions[2]: Identifier[150,151] name="c"
  body[5]: ExpressionStatement[168,192]
    expression: SequenceExpression[169,176]
      expressions[0]: Identifier[169,170] name="a"
      expressions[1]: Identifier[172,173] name="b"
      expressions[2]: Identifier[175,176] name="c"
  body[6]: ExpressionStatement[193,218]
    expression: SequenceExpression[194,201]
      expressions[0]: Identifier[194,195] name="a"
      expressions[1]: Identifier[197,198] name="b"
      expressions[2]: Identifier[200,201] name="c"
  body[7]: ExpressionStatement[219,244]
    expression: SequenceExpression[220,227]
      expressions[0]: Identifier[220,221] name="a"
      expressions[1]: Identifier[223,224] name="b"
      expressions[2]: Identifier[226,227] name="c"
  body[8]: ExpressionStatement[245,267]
    expression: AssignmentExpression[246,251] operator="="
      left: Identifier[246,247] name="a"
      right: Identifier[250,251] name="c"
  body[9]: ExpressionStatement[268,290]
    expression: AssignmentExpression[269,274] operator="="
      left: Identifier[269,270] name="a"
      right: Identifier[273,274] name="c"
  body[10]: ExpressionStatement[291,314]
    expression: AssignmentExpression[292,297] operator="="
      left: Identifier[292,293] name="a"
      right: Identifier[296,297] name="c"
  body[11]: ExpressionStatement[315,338]
    expression: AssignmentExpression[316,321] operator="="
      left: Identifier[316,317] name="a"
      right: Identifier[320,321] name="c"
  body[12]: ExpressionStatement[339,363]
    expression: AssignmentExpression[340,347] operator="="
      left: ObjectPattern[340,343]
        properties: Property[341,342] shorthand kind="init"
          key: Identifier[341,342] name="a"
          value: Identifier[341,342] name="a"
      right: Identifier[346,347] name="c"
  body[13]: ExpressionStatement[364,389]
    expression: AssignmentExpression[365,372] operator="="
      left: ObjectPattern[365,368]
        properties: Property[366,367] shorthand kind="init"
          key: Identifier[366,367] name="a"
          value: Identifier[366,367] name="a"
      right: Identifier[371,372] name="c"
  body[14]: ExpressionStatement[390,415]
    expression: AssignmentExpression[391,398] operator="="
      left: ObjectPattern[391,394]
        properties: Property[392,393] shorthand kind="init"
          key: Identifier[392,393] name="a"
          value: Identifier[392,393] name="a"
      right: Identifier[397,398] name="c"
  body[15]: ExpressionStatement[417,439]
    expression: CallExpression[418,423]
      callee: Identifier[418,421] name="foo"
  body[16]: ExpressionStatement[440,462]
    expression: CallExpression[441,446]
      callee: Identifier[441,444] name="foo"
  body[17]: ExpressionStatement[463,486]
    expression: CallExpression[464,469]
      callee: Identifier[464,467] name="foo"
  body[18]: ExpressionStatement[487,510]
    expression: CallExpression[488,493]
      callee: Identifier[488,491] name="foo"
  body[19]: ExpressionStatement[512,547]
    expression: AssignmentExpression[512,546] operator="="
      left: Identifier[512,520] name="assigned"
      right: SequenceExpression[524,531]
        expressions[0]: Identifier[524,525] name="a"
        expressions[1]: Identifier[527,528] name="b"
        expressions[2]: Identifier[530,531] name="c"
  body[20]: ExpressionStatement[548,583]
    expression: AssignmentExpression[548,568] operator="="
      left: Identifier[548,556] name="assigned"
      right: SequenceExpression[560,567]
        expressions[0]: Identifier[560,561] name="a"
        expressions[1]: Identifier[563,564] name="b"
        expressions[2]: Identifier[566,567] name="c"
  body[21]: ExpressionStatement[584,617]
    expression: AssignmentExpression[584,616] operator="="
      left: Identifier[584,592] name="assigned"
      right: AssignmentExpression[596,601] operator="="
        left: Identifier[596,597] name="a"
        right: Identifier[600,601] name="c"
  body[22]: ExpressionStatement[618,648]
    expression: AssignmentExpression[618,647] operator="="
      left: Identifier[618,619] name="x"
      right: AssignmentExpression[622,647] operator="="
        left: Identifier[622,623] name="y"
        right: AssignmentExpression[627,632] operator="="
          left: Identifier[627,628] name="a"
          right: Identifier[631,632] name="c"
  body[23]: ExpressionStatement[649,679]
    expression: AssignmentExpression[649,678] operator="="
      left: MemberExpression[649,654]
        object: Identifier[649,652] name="obj"
        property: Identifier[653,654] name="p"
      right: AssignmentExpression[658,663] operator="="
        left: Identifier[658,659] name="a"
        right: Identifier[662,663] name="c"
  body[24]: ExpressionStatement[680,715]
    expression: AssignmentExpression[680,714] operator="="
      left: Identifier[680,688] name="assigned"
      right: AssignmentExpression[693,698] operator="="
        left: Identifier[693,694] name="a"
        right: Identifier[697,698] name="c"
  body[25]: FunctionDeclaration[717,833]
    id: Identifier[726,727] name="f"
    body: BlockStatement[730,833]
      body[0]: ReturnStatement[734,765]
        argument: SequenceExpression[742,749]
          expressions[0]: Identifier[742,743] name="a"
          expressions[1]: Identifier[745,746] name="b"
          expressions[2]: Identifier[748,749] name="c"
      body[1]: ReturnStatement[768,799]
        argument: SequenceExpression[776,783]
          expressions[0]: Identifier[776,777] name="a"
          expressions[1]: Identifier[779,780] name="b"
          expressions[2]: Identifier[782,783] name="c"
      body[2]: ReturnStatement[802,831]
        argument: AssignmentExpression[810,815] operator="="
          left: Identifier[810,811] name="a"
          right: Identifier[814,815] name="c"
```

## prints {"mode":"beautify"}: code

```
const x1 = (a, b, c);
const x12 = (a, b, c);
const x2 = a = c;
const x22 = a = c;

a, b, c;
a, b, c;
a, b, c;
a, b, c;
a = c;
a = c;
a = c;
a = c;
({ a } = c);
({ a } = c);
({ a } = c);

foo();
foo();
foo();
foo();

assigned = (a, b, c);
assigned = (a, b, c);
assigned = a = c;
x = y = a = c;
obj.p = a = c;
assigned = a = c;

function f() {
  return a, b, c;
  return a, b, c;
  return a = c;
}
```

## prints {"mode":"minify"}: code

```
const x1=(a,b,c);const x12=(a,b,c);const x2=a=c;const x22=a=c;a,b,c;a,b,c;a,b,c;a,b,c;a=c;a=c;a=c;a=c;({a}=c);({a}=c);({a}=c);foo();foo();foo();foo();assigned=(a,b,c);assigned=(a,b,c);assigned=a=c;x=y=a=c;obj.p=a=c;assigned=a=c;function f(){return a,b,c;return a,b,c;return a=c}
```

## prints {"mode":"copy"}: code

```
const x1 = (a, b, c /* comment */);
const x12 = (a, b, c) /* comment */;
const x2 = (a = c /* comment */);
const x22 = (a = c) /* comment */;

(a, b, c /* comment */);
(a, b, c) /* comment */;
(a, b, c /* comment */
);
(a, b, c
/* comment */
);
(a = c /* comment */);
(a = c) /* comment */;
(a = c /* comment */
);
(a = c
/* comment */
);
({a} = c /* comment */);
({a} = c
/* comment */
);
({a} = c /* comment */
);

(foo() /* comment */);
(foo()) /* comment */;
(foo()
/* comment */
);
(foo() /* comment */
);

assigned = (a, b, c /* comment */);
assigned = (a, b, c) /* comment */;
assigned = (a = c /* comment */);
x = y = (a = c /* comment */);
obj.p = (a = c /* comment */);
assigned = ((a = c) /* comment */);

function f() {
  return (a, b, c /* comment */);
  return (a, b, c) /* comment */;
  return (a = c /* comment */);
}

```
