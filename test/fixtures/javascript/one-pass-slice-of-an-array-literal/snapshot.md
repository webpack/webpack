## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[16,23] .[23,24] name[24,27] ([27,28] string[28,34|29,33]="runs" )[34,35] ;[35,36] return[38,44] num[45,46] ;[46,47] }[48,49] name[50,57] .[57,58] name[58,61] ([61,62] [[62,63] num[63,64] ,[64,65] num[66,67] ,[67,68] num[69,70] ][70,71] .[71,72] name[72,77] ([77,78] num[78,79] )[79,80] [[80,81] num[81,82] ][82,83] ,[83,84] [[85,86] num[86,87] ,[87,88] num[89,90] ,[90,91] num[92,93] ][93,94] .[94,95] name[95,100] ([100,101] +/-[101,102] num[102,103] )[103,104] .[104,105] name[105,111] )[111,112] ;[112,113] name[114,121] .[121,122] name[122,125] ([125,126] [[126,127] num[127,128] ,[128,129] num[130,131] ,[131,132] num[133,134] ][134,135] .[135,136] name[136,141] ([141,142] num[142,143] ,[143,144] num[145,146] )[146,147] [[147,148] num[148,149] ][149,150] ,[150,151] [[152,153] name[153,154] ([154,155] )[155,156] ,[156,157] num[158,159] ,[159,160] num[161,162] ][162,163] .[163,164] name[164,169] ([169,170] num[170,171] )[171,172] [[172,173] num[173,174] ][174,175] )[175,176] ;[176,177] name[178,185] .[185,186] name[186,189] ([189,190] [[190,191] num[191,192] ,[192,193] ,[194,195] num[196,197] ][197,198] .[198,199] name[199,204] ([204,205] num[205,206] )[206,207] [[207,208] num[208,209] ][209,210] )[210,211] ;[211,212] var[213,216] name[217,221] =[222,223] [[224,225] num[225,226] ,[226,227] num[228,229] ][229,230] ;[230,231] name[232,239] .[239,240] name[240,243] ([243,244] [[244,245] num[245,246] ,[246,247] num[248,249] ,[249,250] num[251,252] ][252,253] .[253,254] name[254,259] ([259,260] num[260,263] )[263,264] [[264,265] num[265,266] ][266,267] ,[267,268] [[269,270] num[270,271] ,[271,272] num[273,274] ,[274,275] num[276,277] ][277,278] .[278,279] name[279,284] ([284,285] name[285,286] ([286,287] )[287,288] )[288,289] [[289,290] num[290,291] ][291,292] )[292,293] ;[293,294] name[295,302] .[302,303] name[303,306] ([306,307] [[307,308] num[308,309] ,[309,310] num[311,312] ,[312,313] num[314,315] ][315,316] .[316,317] name[317,322] ([322,323] ([323,324] name[324,325] ([325,326] )[326,327] ,[327,328] num[329,330] )[330,331] )[331,332] [[332,333] num[333,334] ][334,335] ,[335,336] [[337,338] ...[338,341] name[341,345] ,[345,346] num[347,348] ][348,349] .[349,350] name[350,355] ([355,356] num[356,357] )[357,358] [[358,359] num[359,360] ][360,361] )[361,362] ;[362,363] name[364,371] .[371,372] name[372,375] ([375,376] [[376,377] num[377,378] ,[378,379] [[380,381] num[381,382] ][382,383] ,[383,384] num[385,386] ][386,387] .[387,388] name[388,393] ([393,394] num[394,395] )[395,396] [[396,397] num[397,398] ][398,399] ,[399,400] [[401,402] num[402,403] ,[403,404] null[405,409] ,[409,410] num[411,412] ][412,413] .[413,414] name[414,419] ([419,420] num[420,421] )[421,422] [[422,423] num[423,424] ][424,425] )[425,426] ;[426,427] end=428
```

## parses: tree

```
Program[0,428] sourceType="module"
  body[0]: FunctionDeclaration[0,49]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,49]
      body[0]: ExpressionStatement[16,36]
        expression: CallExpression[16,35]
          callee: MemberExpression[16,27]
            object: Identifier[16,23] name="console"
            property: Identifier[24,27] name="log"
          arguments: Literal[28,34] value="runs" raw="\"runs\""
      body[1]: ReturnStatement[38,47]
        argument: Literal[45,46] value=1 raw="1"
  body[1]: ExpressionStatement[50,113]
    expression: CallExpression[50,112]
      callee: MemberExpression[50,61]
        object: Identifier[50,57] name="console"
        property: Identifier[58,61] name="log"
      arguments[0]: MemberExpression[62,83] computed
        object: CallExpression[62,80]
          callee: MemberExpression[62,77]
            object: ArrayExpression[62,71]
              elements[0]: Literal[63,64] value=1 raw="1"
              elements[1]: Literal[66,67] value=2 raw="2"
              elements[2]: Literal[69,70] value=3 raw="3"
            property: Identifier[72,77] name="slice"
          arguments: Literal[78,79] value=1 raw="1"
        property: Literal[81,82] value=1 raw="1"
      arguments[1]: MemberExpression[85,111]
        object: CallExpression[85,104]
          callee: MemberExpression[85,100]
            object: ArrayExpression[85,94]
              elements[0]: Literal[86,87] value=1 raw="1"
              elements[1]: Literal[89,90] value=2 raw="2"
              elements[2]: Literal[92,93] value=3 raw="3"
            property: Identifier[95,100] name="slice"
          arguments: UnaryExpression[101,103] prefix operator="-"
            argument: Literal[102,103] value=2 raw="2"
        property: Identifier[105,111] name="length"
  body[2]: ExpressionStatement[114,177]
    expression: CallExpression[114,176]
      callee: MemberExpression[114,125]
        object: Identifier[114,121] name="console"
        property: Identifier[122,125] name="log"
      arguments[0]: MemberExpression[126,150] computed
        object: CallExpression[126,147]
          callee: MemberExpression[126,141]
            object: ArrayExpression[126,135]
              elements[0]: Literal[127,128] value=1 raw="1"
              elements[1]: Literal[130,131] value=2 raw="2"
              elements[2]: Literal[133,134] value=3 raw="3"
            property: Identifier[136,141] name="slice"
          arguments[0]: Literal[142,143] value=0 raw="0"
          arguments[1]: Literal[145,146] value=1 raw="1"
        property: Literal[148,149] value=5 raw="5"
      arguments[1]: MemberExpression[152,175] computed
        object: CallExpression[152,172]
          callee: MemberExpression[152,169]
            object: ArrayExpression[152,163]
              elements[0]: CallExpression[153,156]
                callee: Identifier[153,154] name="f"
              elements[1]: Literal[158,159] value=2 raw="2"
              elements[2]: Literal[161,162] value=3 raw="3"
            property: Identifier[164,169] name="slice"
          arguments: Literal[170,171] value=1 raw="1"
        property: Literal[173,174] value=1 raw="1"
  body[3]: ExpressionStatement[178,212]
    expression: CallExpression[178,211]
      callee: MemberExpression[178,189]
        object: Identifier[178,185] name="console"
        property: Identifier[186,189] name="log"
      arguments: MemberExpression[190,210] computed
        object: CallExpression[190,207]
          callee: MemberExpression[190,204]
            object: ArrayExpression[190,198]
              elements[0]: Literal[191,192] value=1 raw="1"
              elements[1]: null
              elements[2]: Literal[196,197] value=3 raw="3"
            property: Identifier[199,204] name="slice"
          arguments: Literal[205,206] value=1 raw="1"
        property: Literal[208,209] value=0 raw="0"
  body[4]: VariableDeclaration[213,231] kind="var"
    declarations: VariableDeclarator[217,230]
      id: Identifier[217,221] name="list"
      init: ArrayExpression[224,230]
        elements[0]: Literal[225,226] value=4 raw="4"
        elements[1]: Literal[228,229] value=5 raw="5"
  body[5]: ExpressionStatement[232,294]
    expression: CallExpression[232,293]
      callee: MemberExpression[232,243]
        object: Identifier[232,239] name="console"
        property: Identifier[240,243] name="log"
      arguments[0]: MemberExpression[244,267] computed
        object: CallExpression[244,264]
          callee: MemberExpression[244,259]
            object: ArrayExpression[244,253]
              elements[0]: Literal[245,246] value=1 raw="1"
              elements[1]: Literal[248,249] value=2 raw="2"
              elements[2]: Literal[251,252] value=3 raw="3"
            property: Identifier[254,259] name="slice"
          arguments: Literal[260,263] value=1.5 raw="1.5"
        property: Literal[265,266] value=0 raw="0"
      arguments[1]: MemberExpression[269,292] computed
        object: CallExpression[269,289]
          callee: MemberExpression[269,284]
            object: ArrayExpression[269,278]
              elements[0]: Literal[270,271] value=1 raw="1"
              elements[1]: Literal[273,274] value=2 raw="2"
              elements[2]: Literal[276,277] value=3 raw="3"
            property: Identifier[279,284] name="slice"
          arguments: CallExpression[285,288]
            callee: Identifier[285,286] name="f"
        property: Literal[290,291] value=0 raw="0"
  body[6]: ExpressionStatement[295,363]
    expression: CallExpression[295,362]
      callee: MemberExpression[295,306]
        object: Identifier[295,302] name="console"
        property: Identifier[303,306] name="log"
      arguments[0]: MemberExpression[307,335] computed
        object: CallExpression[307,332]
          callee: MemberExpression[307,322]
            object: ArrayExpression[307,316]
              elements[0]: Literal[308,309] value=1 raw="1"
              elements[1]: Literal[311,312] value=2 raw="2"
              elements[2]: Literal[314,315] value=3 raw="3"
            property: Identifier[317,322] name="slice"
          arguments: SequenceExpression[324,330]
            expressions[0]: CallExpression[324,327]
              callee: Identifier[324,325] name="f"
            expressions[1]: Literal[329,330] value=1 raw="1"
        property: Literal[333,334] value=0 raw="0"
      arguments[1]: MemberExpression[337,361] computed
        object: CallExpression[337,358]
          callee: MemberExpression[337,355]
            object: ArrayExpression[337,349]
              elements[0]: SpreadElement[338,345]
                argument: Identifier[341,345] name="list"
              elements[1]: Literal[347,348] value=2 raw="2"
            property: Identifier[350,355] name="slice"
          arguments: Literal[356,357] value=1 raw="1"
        property: Literal[359,360] value=0 raw="0"
  body[7]: ExpressionStatement[364,427]
    expression: CallExpression[364,426]
      callee: MemberExpression[364,375]
        object: Identifier[364,371] name="console"
        property: Identifier[372,375] name="log"
      arguments[0]: MemberExpression[376,399] computed
        object: CallExpression[376,396]
          callee: MemberExpression[376,393]
            object: ArrayExpression[376,387]
              elements[0]: Literal[377,378] value=1 raw="1"
              elements[1]: ArrayExpression[380,383]
                elements: Literal[381,382] value=2 raw="2"
              elements[2]: Literal[385,386] value=3 raw="3"
            property: Identifier[388,393] name="slice"
          arguments: Literal[394,395] value=1 raw="1"
        property: Literal[397,398] value=0 raw="0"
      arguments[1]: MemberExpression[401,425] computed
        object: CallExpression[401,422]
          callee: MemberExpression[401,419]
            object: ArrayExpression[401,413]
              elements[0]: Literal[402,403] value=1 raw="1"
              elements[1]: Literal[405,409] raw="null"
              elements[2]: Literal[411,412] value=3 raw="3"
            property: Identifier[414,419] name="slice"
          arguments: Literal[420,421] value=1 raw="1"
        property: Literal[423,424] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function f() {
  console.log("runs");
  return 1;
}
console.log([1, 2, 3].slice(1)[1], [1, 2, 3].slice(-2).length);
console.log([1, 2, 3].slice(0, 1)[5], [f(), 2, 3].slice(1)[1]);
console.log([1, , 3].slice(1)[0]);
var list = [4, 5];
console.log([1, 2, 3].slice(1.5)[0], [1, 2, 3].slice(f())[0]);
console.log([1, 2, 3].slice((f(), 1))[0], [...list, 2].slice(1)[0]);
console.log([1, [2], 3].slice(1)[0], [1, null, 3].slice(1)[0]);
```

## prints {"mode":"minify"}: code

```
function f(){console.log("runs");return 1}console.log([1,2,3].slice(1)[1],[1,2,3].slice(-2).length);console.log([1,2,3].slice(0,1)[5],[f(),2,3].slice(1)[1]);console.log([1,,3].slice(1)[0]);var list=[4,5];console.log([1,2,3].slice(1.5)[0],[1,2,3].slice(f())[0]);console.log([1,2,3].slice((f(),1))[0],[...list,2].slice(1)[0]);console.log([1,[2],3].slice(1)[0],[1,null,3].slice(1)[0]);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){return console.log("runs"),1}console.log(3,2),console.log([1,2,3].slice(0,1)[5],[f(),2,3].slice(1)[1]),console.log([1,,3].slice(1)[0]);var list=[4,5];console.log([1,2,3].slice(1.5)[0],[1,2,3].slice(f())[0]),console.log([1,2,3].slice((f(),1))[0],[...list,2].slice(1)[0]),console.log([1,[2],3].slice(1)[0],[1,null,3].slice(1)[0]);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function f(){return console.log("runs"),1}console.log(3,2),console.log([1,2,3].slice(0,1)[5],[f(),2,3].slice(1)[1]),console.log([1,,3].slice(1)[0]);var list=[4,5];console.log([1,2,3].slice(1.5)[0],[1,2,3].slice(f())[0]),console.log([1,2,3].slice((f(),1))[0],[...list,2].slice(1)[0]),console.log([1,[2],3].slice(1)[0],[1,null,3].slice(1)[0]);
```

## prints {"mode":"copy"}: code

```
function f() {
	console.log("runs");
	return 1;
}
console.log([1, 2, 3].slice(1)[1], [1, 2, 3].slice(-2).length);
console.log([1, 2, 3].slice(0, 1)[5], [f(), 2, 3].slice(1)[1]);
console.log([1, , 3].slice(1)[0]);
var list = [4, 5];
console.log([1, 2, 3].slice(1.5)[0], [1, 2, 3].slice(f())[0]);
console.log([1, 2, 3].slice((f(), 1))[0], [...list, 2].slice(1)[0]);
console.log([1, [2], 3].slice(1)[0], [1, null, 3].slice(1)[0]);

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module"}: code

```
function l(){return console.log("runs"),1}console.log(3,2),console.log([1,2,3].slice(0,1)[5],[l(),2,3].slice(1)[1]),console.log([1,,3].slice(1)[0]),console.log([1,2,3].slice(1.5)[0],[1,2,3].slice(l())[0]),console.log([1,2,3].slice((l(),1))[0],5),console.log([1,[2],3].slice(1)[0],[1,null,3].slice(1)[0]);
```
