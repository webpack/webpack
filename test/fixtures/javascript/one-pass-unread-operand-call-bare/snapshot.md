## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] {[6,7] }[7,8] ,[8,9] name[9,11] =[11,12] num[12,13] ,[13,14] name[14,15] =[15,16] num[16,17] ,[17,18] name[18,19] =[19,20] {[20,21] name[21,27] :[27,28] num[28,29] ,[29,30] name[30,39] :[39,40] num[40,41] ,[41,42] name[42,46] ([46,47] )[47,48] {[48,49] name[49,56] .[56,57] name[57,60] ([60,61] string[61,64|62,63]="d" )[64,65] }[65,66] }[66,67] ,[67,68] name[68,69] =[69,70] num[70,71] ;[71,72] name[73,75] &&[75,77] function[77,85] ([85,86] )[86,87] {[87,88] [[88,89] string[89,92|90,91]="a" ,[92,93] string[93,96|94,95]="b" ][96,97] .[97,98] name[98,105] ([105,106] function[106,114] ([114,115] name[115,116] )[116,117] {[117,118] !/~[118,119] name[119,120] [[120,121] name[121,122] ][122,123] &&[123,125] ([125,126] name[126,127] [[127,128] name[128,129] ][129,130] =[130,131] function[131,139] ([139,140] )[140,141] {[141,142] return[142,148] name[149,150] }[150,151] )[151,152] }[152,153] )[153,154] }[154,155] ([155,156] )[156,157] ;[157,158] name[159,160] ||[160,162] function[162,170] name[171,172] ([172,173] name[173,174] )[174,175] {[175,176] num[176,177] ==/!=/===/!==[177,180] name[180,181] .[181,182] name[182,188] &&[188,190] name[190,191] .[191,192] name[192,201] &&[201,203] ([203,204] name[204,205] .[205,206] name[206,215] =[215,216] !/~[216,217] num[217,218] ,[218,219] name[219,220] .[220,221] name[221,225] ([225,226] string[226,233|227,232]="drain" )[233,234] )[234,235] }[235,236] ([236,237] name[237,238] )[238,239] ,[239,240] name[240,241] ++/--[241,243] ;[243,244] name[245,247] &&[247,249] function[249,257] ([257,258] )[258,259] {[259,260] name[260,261] =[261,262] name[262,263] ||[263,265] num[265,266] }[266,267] ([267,268] )[268,269] ;[269,270] name[271,273] ||[273,275] function[275,283] ([283,284] )[284,285] {[285,286] name[286,287] &&[287,289] name[289,290] ++/--[290,292] }[292,293] ([293,294] )[294,295] ;[295,296] name[297,299] &&[299,301] function[301,309] ([309,310] )[310,311] {[311,312] name[312,313] &&[313,315] name[315,316] ++/--[316,318] }[318,319] ([319,320] )[320,321] ;[321,322] name[323,325] ??[325,327] function[327,335] ([335,336] )[336,337] {[337,338] name[338,339] ||[339,341] name[341,342] ++/--[342,344] }[344,345] ([345,346] )[346,347] ;[347,348] name[349,351] ?[351,352] function[352,360] ([360,361] )[361,362] {[362,363] name[363,364] _=[364,366] num[366,367] }[367,368] ([368,369] )[369,370] :[370,371] function[371,379] ([379,380] )[380,381] {[381,382] name[382,383] =[383,384] num[384,385] ,[385,386] name[386,387] ++/--[387,389] }[389,390] ([390,391] )[391,392] ;[392,393] name[394,396] &&[396,398] function[398,406] ([406,407] )[407,408] {[408,409] name[409,410] _=[410,413] num[413,414] }[414,415] ([415,416] )[416,417] ;[417,418] name[419,421] &&[421,423] function[423,431] ([431,432] )[432,433] {[433,434] name[434,435] </>/<=/>=[435,437] num[437,438] &&[438,440] name[440,441] ++/--[441,443] }[443,444] ([444,445] )[445,446] ;[446,447] name[448,450] &&[450,452] function[452,460] ([460,461] )[461,462] {[462,463] var[463,466] name[467,468] =[468,469] name[469,470] ?.[470,472] name[472,478] ;[478,479] name[479,480] ++/--[480,482] }[482,483] ([483,484] )[484,485] ;[485,486] name[487,489] &&[489,491] function[491,499] ([499,500] )[500,501] {[501,502] ([502,503] ([503,504] )[504,505] =>[505,507] name[507,508] ++/--[508,510] )[510,511] ([511,512] )[512,513] }[513,514] ([514,515] )[515,516] ;[516,517] name[518,525] .[525,526] name[526,529] ([529,530] name[530,536] .[536,537] name[537,541] ([541,542] name[542,543] )[543,544] ,[544,545] name[545,546] ,[546,547] name[547,548] ,[548,549] name[549,550] .[550,551] name[551,560] )[560,561] ;[561,562] end=563
```

## parses: tree

```
Program[0,563] sourceType="module"
  body[0]: VariableDeclaration[0,72] kind="var"
    declarations[0]: VariableDeclarator[4,8]
      id: Identifier[4,5] name="r"
      init: ObjectExpression[6,8]
    declarations[1]: VariableDeclarator[9,13]
      id: Identifier[9,11] name="ok"
      init: Literal[12,13] value=1 raw="1"
    declarations[2]: VariableDeclarator[14,17]
      id: Identifier[14,15] name="i"
      init: Literal[16,17] value=0 raw="0"
    declarations[3]: VariableDeclarator[18,67]
      id: Identifier[18,19] name="o"
      init: ObjectExpression[20,67]
        properties[0]: Property[21,29] kind="init"
          key: Identifier[21,27] name="length"
          value: Literal[28,29] value=0 raw="0"
        properties[1]: Property[30,41] kind="init"
          key: Identifier[30,39] name="needDrain"
          value: Literal[40,41] value=1 raw="1"
        properties[2]: Property[42,66] method kind="init"
          key: Identifier[42,46] name="emit"
          value: FunctionExpression[46,66]
            body: BlockStatement[48,66]
              body: ExpressionStatement[49,65]
                expression: CallExpression[49,65]
                  callee: MemberExpression[49,60]
                    object: Identifier[49,56] name="console"
                    property: Identifier[57,60] name="log"
                  arguments: Literal[61,64] value="d" raw="\"d\""
    declarations[4]: VariableDeclarator[68,71]
      id: Identifier[68,69] name="c"
      init: Literal[70,71] value=0 raw="0"
  body[1]: ExpressionStatement[73,158]
    expression: LogicalExpression[73,157] operator="&&"
      left: Identifier[73,75] name="ok"
      right: CallExpression[77,157]
        callee: FunctionExpression[77,155]
          body: BlockStatement[87,155]
            body: ExpressionStatement[88,154]
              expression: CallExpression[88,154]
                callee: MemberExpression[88,105]
                  object: ArrayExpression[88,97]
                    elements[0]: Literal[89,92] value="a" raw="\"a\""
                    elements[1]: Literal[93,96] value="b" raw="\"b\""
                  property: Identifier[98,105] name="forEach"
                arguments: FunctionExpression[106,153]
                  params: Identifier[115,116] name="t"
                  body: BlockStatement[117,153]
                    body: ExpressionStatement[118,152]
                      expression: LogicalExpression[118,152] operator="&&"
                        left: UnaryExpression[118,123] prefix operator="!"
                          argument: MemberExpression[119,123] computed
                            object: Identifier[119,120] name="r"
                            property: Identifier[121,122] name="t"
                        right: AssignmentExpression[126,151] operator="="
                          left: MemberExpression[126,130] computed
                            object: Identifier[126,127] name="r"
                            property: Identifier[128,129] name="t"
                          right: FunctionExpression[131,151]
                            body: BlockStatement[141,151]
                              body: ReturnStatement[142,150]
                                argument: Identifier[149,150] name="t"
  body[2]: ExpressionStatement[159,244]
    expression: SequenceExpression[159,243]
      expressions[0]: LogicalExpression[159,239] operator="||"
        left: Identifier[159,160] name="i"
        right: CallExpression[162,239]
          callee: FunctionExpression[162,236]
            id: Identifier[171,172] name="g"
            params: Identifier[173,174] name="s"
            body: BlockStatement[175,236]
              body: ExpressionStatement[176,235]
                expression: LogicalExpression[176,235] operator="&&"
                  left: LogicalExpression[176,201] operator="&&"
                    left: BinaryExpression[176,188] operator="==="
                      left: Literal[176,177] value=0 raw="0"
                      right: MemberExpression[180,188]
                        object: Identifier[180,181] name="s"
                        property: Identifier[182,188] name="length"
                    right: MemberExpression[190,201]
                      object: Identifier[190,191] name="s"
                      property: Identifier[192,201] name="needDrain"
                  right: SequenceExpression[204,234]
                    expressions[0]: AssignmentExpression[204,218] operator="="
                      left: MemberExpression[204,215]
                        object: Identifier[204,205] name="s"
                        property: Identifier[206,215] name="needDrain"
                      right: UnaryExpression[216,218] prefix operator="!"
                        argument: Literal[217,218] value=1 raw="1"
                    expressions[1]: CallExpression[219,234]
                      callee: MemberExpression[219,225]
                        object: Identifier[219,220] name="s"
                        property: Identifier[221,225] name="emit"
                      arguments: Literal[226,233] value="drain" raw="\"drain\""
          arguments: Identifier[237,238] name="o"
      expressions[1]: UpdateExpression[240,243] operator="++"
        argument: Identifier[240,241] name="c"
  body[3]: ExpressionStatement[245,270]
    expression: LogicalExpression[245,269] operator="&&"
      left: Identifier[245,247] name="ok"
      right: CallExpression[249,269]
        callee: FunctionExpression[249,267]
          body: BlockStatement[259,267]
            body: ExpressionStatement[260,266]
              expression: AssignmentExpression[260,266] operator="="
                left: Identifier[260,261] name="c"
                right: LogicalExpression[262,266] operator="||"
                  left: Identifier[262,263] name="c"
                  right: Literal[265,266] value=1 raw="1"
  body[4]: ExpressionStatement[271,296]
    expression: LogicalExpression[271,295] operator="||"
      left: Identifier[271,273] name="ok"
      right: CallExpression[275,295]
        callee: FunctionExpression[275,293]
          body: BlockStatement[285,293]
            body: ExpressionStatement[286,292]
              expression: LogicalExpression[286,292] operator="&&"
                left: Identifier[286,287] name="i"
                right: UpdateExpression[289,292] operator="++"
                  argument: Identifier[289,290] name="c"
  body[5]: ExpressionStatement[297,322]
    expression: LogicalExpression[297,321] operator="&&"
      left: Identifier[297,299] name="ok"
      right: CallExpression[301,321]
        callee: FunctionExpression[301,319]
          body: BlockStatement[311,319]
            body: ExpressionStatement[312,318]
              expression: LogicalExpression[312,318] operator="&&"
                left: Identifier[312,313] name="i"
                right: UpdateExpression[315,318] operator="++"
                  argument: Identifier[315,316] name="c"
  body[6]: ExpressionStatement[323,348]
    expression: LogicalExpression[323,347] operator="??"
      left: Identifier[323,325] name="ok"
      right: CallExpression[327,347]
        callee: FunctionExpression[327,345]
          body: BlockStatement[337,345]
            body: ExpressionStatement[338,344]
              expression: LogicalExpression[338,344] operator="||"
                left: Identifier[338,339] name="i"
                right: UpdateExpression[341,344] operator="++"
                  argument: Identifier[341,342] name="c"
  body[7]: ExpressionStatement[349,393]
    expression: ConditionalExpression[349,392]
      test: Identifier[349,351] name="ok"
      consequent: CallExpression[352,370]
        callee: FunctionExpression[352,368]
          body: BlockStatement[362,368]
            body: ExpressionStatement[363,367]
              expression: AssignmentExpression[363,367] operator="+="
                left: Identifier[363,364] name="c"
                right: Literal[366,367] value=1 raw="1"
      alternate: CallExpression[371,392]
        callee: FunctionExpression[371,390]
          body: BlockStatement[381,390]
            body: ExpressionStatement[382,389]
              expression: SequenceExpression[382,389]
                expressions[0]: AssignmentExpression[382,385] operator="="
                  left: Identifier[382,383] name="c"
                  right: Literal[384,385] value=2 raw="2"
                expressions[1]: UpdateExpression[386,389] operator="++"
                  argument: Identifier[386,387] name="i"
  body[8]: ExpressionStatement[394,418]
    expression: LogicalExpression[394,417] operator="&&"
      left: Identifier[394,396] name="ok"
      right: CallExpression[398,417]
        callee: FunctionExpression[398,415]
          body: BlockStatement[408,415]
            body: ExpressionStatement[409,414]
              expression: AssignmentExpression[409,414] operator=">>="
                left: Identifier[409,410] name="c"
                right: Literal[413,414] value=1 raw="1"
  body[9]: ExpressionStatement[419,447]
    expression: LogicalExpression[419,446] operator="&&"
      left: Identifier[419,421] name="ok"
      right: CallExpression[423,446]
        callee: FunctionExpression[423,444]
          body: BlockStatement[433,444]
            body: ExpressionStatement[434,443]
              expression: LogicalExpression[434,443] operator="&&"
                left: BinaryExpression[434,438] operator=">="
                  left: Identifier[434,435] name="c"
                  right: Literal[437,438] value=1 raw="1"
                right: UpdateExpression[440,443] operator="++"
                  argument: Identifier[440,441] name="i"
  body[10]: ExpressionStatement[448,486]
    expression: LogicalExpression[448,485] operator="&&"
      left: Identifier[448,450] name="ok"
      right: CallExpression[452,485]
        callee: FunctionExpression[452,483]
          body: BlockStatement[462,483]
            body[0]: VariableDeclaration[463,479] kind="var"
              declarations: VariableDeclarator[467,478]
                id: Identifier[467,468] name="q"
                init: ChainExpression[469,478]
                  expression: MemberExpression[469,478] optional
                    object: Identifier[469,470] name="o"
                    property: Identifier[472,478] name="length"
            body[1]: ExpressionStatement[479,482]
              expression: UpdateExpression[479,482] operator="++"
                argument: Identifier[479,480] name="c"
  body[11]: ExpressionStatement[487,517]
    expression: LogicalExpression[487,516] operator="&&"
      left: Identifier[487,489] name="ok"
      right: CallExpression[491,516]
        callee: FunctionExpression[491,514]
          body: BlockStatement[501,514]
            body: ExpressionStatement[502,513]
              expression: CallExpression[502,513]
                callee: ArrowFunctionExpression[503,510] expression
                  body: UpdateExpression[507,510] operator="++"
                    argument: Identifier[507,508] name="c"
  body[12]: ExpressionStatement[518,562]
    expression: CallExpression[518,561]
      callee: MemberExpression[518,529]
        object: Identifier[518,525] name="console"
        property: Identifier[526,529] name="log"
      arguments[0]: CallExpression[530,544]
        callee: MemberExpression[530,541]
          object: Identifier[530,536] name="Object"
          property: Identifier[537,541] name="keys"
        arguments: Identifier[542,543] name="r"
      arguments[1]: Identifier[545,546] name="c"
      arguments[2]: Identifier[547,548] name="i"
      arguments[3]: MemberExpression[549,560]
        object: Identifier[549,550] name="o"
        property: Identifier[551,560] name="needDrain"
```

## prints {"mode":"beautify"}: code

```
var r = {},
ok = 1,
i = 0,
o = {
  length: 0,
  needDrain: 1,
  emit() {
    console.log("d");
  },
},
c = 0;
ok &&
  function () {
    ["a", "b"].forEach(function (t) {
      !r[t] &&
        (
          r[t] = function () {
            return t;
          }
        );
    });
  }();
i ||
  function g(s) {
    0 === s.length && s.needDrain && (s.needDrain = !1, s.emit("drain"));
  }(o),
c++;
ok &&
  function () {
    c = c || 1;
  }();
ok ||
  function () {
    i && c++;
  }();
ok &&
  function () {
    i && c++;
  }();
ok ??
  function () {
    i || c++;
  }();
ok ? function () {
  c += 1;
}() : function () {
  c = 2, i++;
}();
ok &&
  function () {
    c >>= 1;
  }();
ok &&
  function () {
    c >= 1 && i++;
  }();
ok &&
  function () {
    var q = o?.length;
    c++;
  }();
ok &&
  function () {
    (() => c++)();
  }();
console.log(Object.keys(r), c, i, o.needDrain);
```

## prints {"mode":"minify"}: code

```
var r={},ok=1,i=0,o={length:0,needDrain:1,emit(){console.log("d")}},c=0;ok&&function(){["a","b"].forEach(function(t){!r[t]&&(r[t]=function(){return t})})}();i||function g(s){0===s.length&&s.needDrain&&(s.needDrain=!1,s.emit("drain"))}(o),c++;ok&&function(){c=c||1}();ok||function(){i&&c++}();ok&&function(){i&&c++}();ok??function(){i||c++}();ok?function(){c+=1}():function(){c=2,i++}();ok&&function(){c>>=1}();ok&&function(){c>=1&&i++}();ok&&function(){var q=o?.length;c++}();ok&&function(){(()=>c++)()}();console.log(Object.keys(r),c,i,o.needDrain);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var r={},i=0,o={length:0,needDrain:1,emit(){console.log("d")}},c=0;["a","b"].forEach(function(t){r[t]||(r[t]=function(){return t})}),i||o.length===0&&o.needDrain&&(o.needDrain=!1,o.emit("drain")),c++,c=c||1,i&&c++,c+=1,c>>=1,c>=1&&i++,c++,c++,console.log(Object.keys(r),c,i,o.needDrain);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var r={},ok=1,i=0,o={length:0,needDrain:1,emit(){console.log("d")}},c=0;ok&&["a","b"].forEach(function(t){r[t]||(r[t]=function(){return t})}),i||function(s){s.length===0&&s.needDrain&&(s.needDrain=!1,s.emit("drain"))}(o),c++,ok&&(c=c||1),ok||i&&c++,ok&&i&&c++,ok??void(i||c++),ok?c+=1:(c=2,i++),ok&&(c>>=1),ok&&c>=1&&i++,ok&&c++,ok&&c++,console.log(Object.keys(r),c,i,o.needDrain);
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"toplevel":true},"mangle":true}: code

```
var r={},i=0,o={length:0,needDrain:1,emit(){console.log("d")}},c=0;["a","b"].forEach(function(n){r[n]||(r[n]=function(){return n})}),i||o.length===0&&o.needDrain&&(o.needDrain=!1,o.emit("drain")),c++,c=c||1,i&&c++,c+=1,c>>=1,c>=1&&i++,c++,c++,console.log(Object.keys(r),c,i,o.needDrain);
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{"toplevel":true},"mangle":true}: code

```
var n={},o=0,c={length:0,needDrain:1,emit(){console.log("d")}},i=0;["a","b"].forEach(function(o){n[o]||(n[o]=function(){return o})}),o||c.length===0&&c.needDrain&&(c.needDrain=!1,c.emit("drain")),i++,i=i||1,o&&i++,i+=1,i>>=1,i>=1&&o++,i++,i++,console.log(Object.keys(n),i,o,c.needDrain);
```

## prints {"mode":"copy"}: code

```
var r={},ok=1,i=0,o={length:0,needDrain:1,emit(){console.log("d")}},c=0;
ok&&function(){["a","b"].forEach(function(t){!r[t]&&(r[t]=function(){return t})})}();
i||function g(s){0===s.length&&s.needDrain&&(s.needDrain=!1,s.emit("drain"))}(o),c++;
ok&&function(){c=c||1}();
ok||function(){i&&c++}();
ok&&function(){i&&c++}();
ok??function(){i||c++}();
ok?function(){c+=1}():function(){c=2,i++}();
ok&&function(){c>>=1}();
ok&&function(){c>=1&&i++}();
ok&&function(){var q=o?.length;c++}();
ok&&function(){(()=>c++)()}();
console.log(Object.keys(r),c,i,o.needDrain);

```
