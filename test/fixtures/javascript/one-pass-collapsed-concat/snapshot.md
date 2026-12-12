## tokenizes: tokens

```
function[0,8] name[9,29] ([29,30] )[30,31] {[32,33] const[35,40] name[41,42] =[43,44] [[45,46] num[46,47] ,[47,48] num[49,50] ][50,51] ;[51,52] return[54,60] name[61,62] .[62,63] name[63,69] ([69,70] [[70,71] num[71,72] ][72,73] )[73,74] .[74,75] name[75,81] ;[81,82] }[83,84] function[85,93] name[94,112] ([112,113] )[113,114] {[115,116] const[118,123] name[124,125] =[126,127] [[128,129] num[129,130] ,[130,131] num[132,133] ][133,134] ;[134,135] return[137,143] name[144,145] .[145,146] name[146,152] ([152,153] [[153,154] num[154,155] ][155,156] )[156,157] .[157,158] name[158,162] ([162,163] string[163,166|164,165]="," )[166,167] ;[167,168] }[169,170] function[171,179] name[180,195] ([195,196] )[196,197] {[198,199] const[201,206] name[207,208] =[209,210] [[211,212] num[212,213] ][213,214] ;[214,215] return[217,223] [[224,225] num[225,226] ,[226,227] num[228,229] ][229,230] .[230,231] name[231,237] ([237,238] name[238,239] )[239,240] .[240,241] name[241,247] ;[247,248] }[249,250] function[251,259] name[260,273] ([273,274] )[274,275] {[276,277] const[279,284] name[285,286] =[287,288] [[289,290] num[290,291] ][291,292] ;[292,293] return[295,301] [[302,303] num[303,304] ,[304,305] num[306,307] ][307,308] .[308,309] name[309,315] ([315,316] name[316,317] )[317,318] .[318,319] name[319,323] ([323,324] string[324,327|325,326]="," )[327,328] ;[328,329] }[330,331] function[332,340] name[341,355] ([355,356] )[356,357] {[358,359] const[361,366] name[367,368] =[369,370] [[371,372] num[372,373] ,[373,374] num[375,376] ][376,377] ;[377,378] const[380,385] name[386,387] =[388,389] [[390,391] num[391,392] ][392,393] ;[393,394] return[396,402] name[403,404] .[404,405] name[405,411] ([411,412] name[412,413] )[413,414] .[414,415] name[415,419] ([419,420] string[420,423|421,422]="-" )[423,424] ;[424,425] }[426,427] function[428,436] name[437,452] ([452,453] )[453,454] {[455,456] const[458,463] name[464,465] =[466,467] num[468,469] ;[469,470] return[472,478] [[479,480] num[480,481] ,[481,482] num[483,484] ][484,485] .[485,486] name[486,492] ([492,493] name[493,494] )[494,495] ;[495,496] }[497,498] function[499,507] name[508,532] ([532,533] )[533,534] {[535,536] const[538,543] name[544,545] =[546,547] [[548,549] num[549,550] ,[550,551] ,[552,553] num[554,555] ][555,556] ;[556,557] return[559,565] name[566,567] .[567,568] name[568,574] ([574,575] [[575,576] num[576,577] ][577,578] )[578,579] .[579,580] name[580,586] ;[586,587] }[588,589] name[590,597] .[597,598] name[598,601] ([601,602] name[604,624] ([624,625] )[625,626] ,[626,627] name[629,647] ([647,648] )[648,649] ,[649,650] name[652,667] ([667,668] )[668,669] ,[669,670] name[672,685] ([685,686] )[686,687] ,[687,688] name[690,704] ([704,705] )[705,706] ,[706,707] name[709,724] ([724,725] )[725,726] ,[726,727] name[729,753] ([753,754] )[754,755] )[756,757] ;[757,758] end=759
```

## parses: tree

```
Program[0,759] sourceType="module"
  body[0]: FunctionDeclaration[0,84]
    id: Identifier[9,29] name="concatReceiverLength"
    body: BlockStatement[32,84]
      body[0]: VariableDeclaration[35,52] kind="const"
        declarations: VariableDeclarator[41,51]
          id: Identifier[41,42] name="a"
          init: ArrayExpression[45,51]
            elements[0]: Literal[46,47] value=1 raw="1"
            elements[1]: Literal[49,50] value=2 raw="2"
      body[1]: ReturnStatement[54,82]
        argument: MemberExpression[61,81]
          object: CallExpression[61,74]
            callee: MemberExpression[61,69]
              object: Identifier[61,62] name="a"
              property: Identifier[63,69] name="concat"
            arguments: ArrayExpression[70,73]
              elements: Literal[71,72] value=3 raw="3"
          property: Identifier[75,81] name="length"
  body[1]: FunctionDeclaration[85,170]
    id: Identifier[94,112] name="concatReceiverJoin"
    body: BlockStatement[115,170]
      body[0]: VariableDeclaration[118,135] kind="const"
        declarations: VariableDeclarator[124,134]
          id: Identifier[124,125] name="a"
          init: ArrayExpression[128,134]
            elements[0]: Literal[129,130] value=1 raw="1"
            elements[1]: Literal[132,133] value=2 raw="2"
      body[1]: ReturnStatement[137,168]
        argument: CallExpression[144,167]
          callee: MemberExpression[144,162]
            object: CallExpression[144,157]
              callee: MemberExpression[144,152]
                object: Identifier[144,145] name="a"
                property: Identifier[146,152] name="concat"
              arguments: ArrayExpression[153,156]
                elements: Literal[154,155] value=3 raw="3"
            property: Identifier[158,162] name="join"
          arguments: Literal[163,166] value="," raw="\",\""
  body[2]: FunctionDeclaration[171,250]
    id: Identifier[180,195] name="concatArgLength"
    body: BlockStatement[198,250]
      body[0]: VariableDeclaration[201,215] kind="const"
        declarations: VariableDeclarator[207,214]
          id: Identifier[207,208] name="b"
          init: ArrayExpression[211,214]
            elements: Literal[212,213] value=3 raw="3"
      body[1]: ReturnStatement[217,248]
        argument: MemberExpression[224,247]
          object: CallExpression[224,240]
            callee: MemberExpression[224,237]
              object: ArrayExpression[224,230]
                elements[0]: Literal[225,226] value=1 raw="1"
                elements[1]: Literal[228,229] value=2 raw="2"
              property: Identifier[231,237] name="concat"
            arguments: Identifier[238,239] name="b"
          property: Identifier[241,247] name="length"
  body[3]: FunctionDeclaration[251,331]
    id: Identifier[260,273] name="concatArgJoin"
    body: BlockStatement[276,331]
      body[0]: VariableDeclaration[279,293] kind="const"
        declarations: VariableDeclarator[285,292]
          id: Identifier[285,286] name="b"
          init: ArrayExpression[289,292]
            elements: Literal[290,291] value=3 raw="3"
      body[1]: ReturnStatement[295,329]
        argument: CallExpression[302,328]
          callee: MemberExpression[302,323]
            object: CallExpression[302,318]
              callee: MemberExpression[302,315]
                object: ArrayExpression[302,308]
                  elements[0]: Literal[303,304] value=1 raw="1"
                  elements[1]: Literal[306,307] value=2 raw="2"
                property: Identifier[309,315] name="concat"
              arguments: Identifier[316,317] name="b"
            property: Identifier[319,323] name="join"
          arguments: Literal[324,327] value="," raw="\",\""
  body[4]: FunctionDeclaration[332,427]
    id: Identifier[341,355] name="concatBothJoin"
    body: BlockStatement[358,427]
      body[0]: VariableDeclaration[361,378] kind="const"
        declarations: VariableDeclarator[367,377]
          id: Identifier[367,368] name="a"
          init: ArrayExpression[371,377]
            elements[0]: Literal[372,373] value=1 raw="1"
            elements[1]: Literal[375,376] value=2 raw="2"
      body[1]: VariableDeclaration[380,394] kind="const"
        declarations: VariableDeclarator[386,393]
          id: Identifier[386,387] name="b"
          init: ArrayExpression[390,393]
            elements: Literal[391,392] value=3 raw="3"
      body[2]: ReturnStatement[396,425]
        argument: CallExpression[403,424]
          callee: MemberExpression[403,419]
            object: CallExpression[403,414]
              callee: MemberExpression[403,411]
                object: Identifier[403,404] name="a"
                property: Identifier[405,411] name="concat"
              arguments: Identifier[412,413] name="b"
            property: Identifier[415,419] name="join"
          arguments: Literal[420,423] value="-" raw="\"-\""
  body[5]: FunctionDeclaration[428,498]
    id: Identifier[437,452] name="concatScalarArg"
    body: BlockStatement[455,498]
      body[0]: VariableDeclaration[458,470] kind="const"
        declarations: VariableDeclarator[464,469]
          id: Identifier[464,465] name="x"
          init: Literal[468,469] value=4 raw="4"
      body[1]: ReturnStatement[472,496]
        argument: CallExpression[479,495]
          callee: MemberExpression[479,492]
            object: ArrayExpression[479,485]
              elements[0]: Literal[480,481] value=1 raw="1"
              elements[1]: Literal[483,484] value=2 raw="2"
            property: Identifier[486,492] name="concat"
          arguments: Identifier[493,494] name="x"
  body[6]: FunctionDeclaration[499,589]
    id: Identifier[508,532] name="concatHoleReceiverLength"
    body: BlockStatement[535,589]
      body[0]: VariableDeclaration[538,557] kind="const"
        declarations: VariableDeclarator[544,556]
          id: Identifier[544,545] name="a"
          init: ArrayExpression[548,556]
            elements[0]: Literal[549,550] value=1 raw="1"
            elements[1]: null
            elements[2]: Literal[554,555] value=3 raw="3"
      body[1]: ReturnStatement[559,587]
        argument: MemberExpression[566,586]
          object: CallExpression[566,579]
            callee: MemberExpression[566,574]
              object: Identifier[566,567] name="a"
              property: Identifier[568,574] name="concat"
            arguments: ArrayExpression[575,578]
              elements: Literal[576,577] value=4 raw="4"
          property: Identifier[580,586] name="length"
  body[7]: ExpressionStatement[590,758]
    expression: CallExpression[590,757]
      callee: MemberExpression[590,601]
        object: Identifier[590,597] name="console"
        property: Identifier[598,601] name="log"
      arguments[0]: CallExpression[604,626]
        callee: Identifier[604,624] name="concatReceiverLength"
      arguments[1]: CallExpression[629,649]
        callee: Identifier[629,647] name="concatReceiverJoin"
      arguments[2]: CallExpression[652,669]
        callee: Identifier[652,667] name="concatArgLength"
      arguments[3]: CallExpression[672,687]
        callee: Identifier[672,685] name="concatArgJoin"
      arguments[4]: CallExpression[690,706]
        callee: Identifier[690,704] name="concatBothJoin"
      arguments[5]: CallExpression[709,726]
        callee: Identifier[709,724] name="concatScalarArg"
      arguments[6]: CallExpression[729,755]
        callee: Identifier[729,753] name="concatHoleReceiverLength"
```

## prints {"mode":"beautify"}: code

```
function concatReceiverLength() {
  const a = [1, 2];
  return a.concat([3]).length;
}
function concatReceiverJoin() {
  const a = [1, 2];
  return a.concat([3]).join(",");
}
function concatArgLength() {
  const b = [3];
  return [1, 2].concat(b).length;
}
function concatArgJoin() {
  const b = [3];
  return [1, 2].concat(b).join(",");
}
function concatBothJoin() {
  const a = [1, 2];
  const b = [3];
  return a.concat(b).join("-");
}
function concatScalarArg() {
  const x = 4;
  return [1, 2].concat(x);
}
function concatHoleReceiverLength() {
  const a = [1, , 3];
  return a.concat([4]).length;
}
console.log(
  concatReceiverLength(),
  concatReceiverJoin(),
  concatArgLength(),
  concatArgJoin(),
  concatBothJoin(),
  concatScalarArg(),
  concatHoleReceiverLength()
);
```

## prints {"mode":"minify"}: code

```
function concatReceiverLength(){const a=[1,2];return a.concat([3]).length}function concatReceiverJoin(){const a=[1,2];return a.concat([3]).join(",")}function concatArgLength(){const b=[3];return[1,2].concat(b).length}function concatArgJoin(){const b=[3];return[1,2].concat(b).join(",")}function concatBothJoin(){const a=[1,2];const b=[3];return a.concat(b).join("-")}function concatScalarArg(){const x=4;return[1,2].concat(x)}function concatHoleReceiverLength(){const a=[1,,3];return a.concat([4]).length}console.log(concatReceiverLength(),concatReceiverJoin(),concatArgLength(),concatArgJoin(),concatBothJoin(),concatScalarArg(),concatHoleReceiverLength());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(3,"1,2,3",3,"1,2,3","1-2-3",[1,2,4],[1,,3].concat([4]).length);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function concatReceiverLength(){return 3}function concatReceiverJoin(){return"1,2,3"}function concatArgLength(){return 3}function concatArgJoin(){return"1,2,3"}function concatBothJoin(){return"1-2-3"}function concatScalarArg(){return[1,2,4]}function concatHoleReceiverLength(){return[1,,3].concat([4]).length}console.log(concatReceiverLength(),concatReceiverJoin(),concatArgLength(),concatArgJoin(),concatBothJoin(),concatScalarArg(),concatHoleReceiverLength());
```

## prints {"mode":"copy"}: code

```
function concatReceiverLength() {
	const a = [1, 2];
	return a.concat([3]).length;
}
function concatReceiverJoin() {
	const a = [1, 2];
	return a.concat([3]).join(",");
}
function concatArgLength() {
	const b = [3];
	return [1, 2].concat(b).length;
}
function concatArgJoin() {
	const b = [3];
	return [1, 2].concat(b).join(",");
}
function concatBothJoin() {
	const a = [1, 2];
	const b = [3];
	return a.concat(b).join("-");
}
function concatScalarArg() {
	const x = 4;
	return [1, 2].concat(x);
}
function concatHoleReceiverLength() {
	const a = [1, , 3];
	return a.concat([4]).length;
}
console.log(
	concatReceiverLength(),
	concatReceiverJoin(),
	concatArgLength(),
	concatArgJoin(),
	concatBothJoin(),
	concatScalarArg(),
	concatHoleReceiverLength()
);

```
