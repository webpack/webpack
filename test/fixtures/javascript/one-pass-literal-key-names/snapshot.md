## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] {[12,13] null[14,18] :[18,19] num[20,21] }[22,23] [[23,24] null[24,28] ][28,29] ,[29,30] {[31,32] [[33,34] null[34,38] ][38,39] :[39,40] num[41,42] }[43,44] .[44,45] null[45,49] ,[49,50] {[51,52] name[53,62] :[62,63] num[64,65] }[66,67] [[67,68] void[68,72] num[73,74] ][74,75] )[75,76] ;[76,77] name[78,85] .[85,86] name[86,89] ([89,90] {[90,91] true[92,96] :[96,97] num[98,99] }[100,101] [[101,102] true[102,106] ][106,107] ,[107,108] {[109,110] num[111,114]=1000 :[114,115] num[116,117] }[118,119] [[119,120] num[120,124] ][124,125] ,[125,126] {[127,128] [[129,130] void[130,134] num[135,136] ][136,137] :[137,138] num[139,140] ,[140,141] name[142,143] :[143,144] num[145,146] }[147,148] .[148,149] name[149,158] )[158,159] ;[159,160] ([161,162] function[162,170] ([171,172] )[172,173] {[174,175] var[177,180] name[181,182] =[183,184] {[185,186] }[186,187] ;[187,188] name[190,191] [[191,192] null[192,196] ][196,197] =[198,199] num[200,201] ;[201,202] name[204,205] .[205,206] name[206,207] =[208,209] num[210,211] ;[211,212] name[214,221] .[221,222] name[222,225] ([225,226] name[226,227] [[227,228] null[228,232] ][232,233] +/-[234,235] name[236,237] .[237,238] name[238,239] )[239,240] ;[240,241] }[242,243] )[243,244] ([244,245] )[245,246] ;[246,247] ([248,249] function[249,257] ([258,259] )[259,260] {[261,262] var[264,267] name[268,269] =[270,271] {[272,273] [[274,275] void[275,279] num[280,281] ][281,282] :[282,283] string[284,287|285,286]="u" ,[287,288] name[289,290] :[290,291] string[292,295|293,294]="n" }[296,297] ;[297,298] name[300,307] .[307,308] name[308,311] ([311,312] name[312,313] [[313,314] void[314,318] num[319,320] ][320,321] +/-[322,323] name[324,325] .[325,326] name[326,327] )[327,328] ;[328,329] }[330,331] )[331,332] ([332,333] )[333,334] ;[334,335] ([336,337] function[337,345] ([346,347] name[347,356] )[356,357] {[358,359] name[361,368] .[368,369] name[369,372] ([372,373] {[373,374] name[375,384] :[384,385] num[386,387] ,[387,388] name[389,390] :[390,391] num[392,393] }[394,395] [[395,396] name[396,405] ][405,406] )[406,407] ;[407,408] }[409,410] )[410,411] ([411,412] string[412,415|413,414]="x" )[415,416] ;[416,417] end=418
```

## parses: tree

```
Program[0,418] sourceType="module"
  body[0]: ExpressionStatement[0,77]
    expression: CallExpression[0,76]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: MemberExpression[12,29] computed
        object: ObjectExpression[12,23]
          properties: Property[14,21] kind="init"
            key: Identifier[14,18] name="null"
            value: Literal[20,21] value=1 raw="1"
        property: Literal[24,28] raw="null"
      arguments[1]: MemberExpression[31,49]
        object: ObjectExpression[31,44]
          properties: Property[33,42] computed kind="init"
            key: Literal[34,38] raw="null"
            value: Literal[41,42] value=2 raw="2"
        property: Identifier[45,49] name="null"
      arguments[2]: MemberExpression[51,75] computed
        object: ObjectExpression[51,67]
          properties: Property[53,65] kind="init"
            key: Identifier[53,62] name="undefined"
            value: Literal[64,65] value=3 raw="3"
        property: UnaryExpression[68,74] prefix operator="void"
          argument: Literal[73,74] value=0 raw="0"
  body[1]: ExpressionStatement[78,160]
    expression: CallExpression[78,159]
      callee: MemberExpression[78,89]
        object: Identifier[78,85] name="console"
        property: Identifier[86,89] name="log"
      arguments[0]: MemberExpression[90,107] computed
        object: ObjectExpression[90,101]
          properties: Property[92,99] kind="init"
            key: Identifier[92,96] name="true"
            value: Literal[98,99] value=4 raw="4"
        property: Literal[102,106] value=true raw="true"
      arguments[1]: MemberExpression[109,125] computed
        object: ObjectExpression[109,119]
          properties: Property[111,117] kind="init"
            key: Literal[111,114] value=1000 raw="1e3"
            value: Literal[116,117] value=5 raw="5"
        property: Literal[120,124] value=1000 raw="1000"
      arguments[2]: MemberExpression[127,158]
        object: ObjectExpression[127,148]
          properties[0]: Property[129,140] computed kind="init"
            key: UnaryExpression[130,136] prefix operator="void"
              argument: Literal[135,136] value=0 raw="0"
            value: Literal[139,140] value=6 raw="6"
          properties[1]: Property[142,146] kind="init"
            key: Identifier[142,143] name="b"
            value: Literal[145,146] value=7 raw="7"
        property: Identifier[149,158] name="undefined"
  body[2]: ExpressionStatement[161,247]
    expression: CallExpression[161,246]
      callee: FunctionExpression[162,243]
        body: BlockStatement[174,243]
          body[0]: VariableDeclaration[177,188] kind="var"
            declarations: VariableDeclarator[181,187]
              id: Identifier[181,182] name="o"
              init: ObjectExpression[185,187]
          body[1]: ExpressionStatement[190,202]
            expression: AssignmentExpression[190,201] operator="="
              left: MemberExpression[190,197] computed
                object: Identifier[190,191] name="o"
                property: Literal[192,196] raw="null"
              right: Literal[200,201] value=1 raw="1"
          body[2]: ExpressionStatement[204,212]
            expression: AssignmentExpression[204,211] operator="="
              left: MemberExpression[204,207]
                object: Identifier[204,205] name="o"
                property: Identifier[206,207] name="x"
              right: Literal[210,211] value=2 raw="2"
          body[3]: ExpressionStatement[214,241]
            expression: CallExpression[214,240]
              callee: MemberExpression[214,225]
                object: Identifier[214,221] name="console"
                property: Identifier[222,225] name="log"
              arguments: BinaryExpression[226,239] operator="+"
                left: MemberExpression[226,233] computed
                  object: Identifier[226,227] name="o"
                  property: Literal[228,232] raw="null"
                right: MemberExpression[236,239]
                  object: Identifier[236,237] name="o"
                  property: Identifier[238,239] name="x"
  body[3]: ExpressionStatement[248,335]
    expression: CallExpression[248,334]
      callee: FunctionExpression[249,331]
        body: BlockStatement[261,331]
          body[0]: VariableDeclaration[264,298] kind="var"
            declarations: VariableDeclarator[268,297]
              id: Identifier[268,269] name="o"
              init: ObjectExpression[272,297]
                properties[0]: Property[274,287] computed kind="init"
                  key: UnaryExpression[275,281] prefix operator="void"
                    argument: Literal[280,281] value=0 raw="0"
                  value: Literal[284,287] value="u" raw="\"u\""
                properties[1]: Property[289,295] kind="init"
                  key: Identifier[289,290] name="n"
                  value: Literal[292,295] value="n" raw="\"n\""
          body[1]: ExpressionStatement[300,329]
            expression: CallExpression[300,328]
              callee: MemberExpression[300,311]
                object: Identifier[300,307] name="console"
                property: Identifier[308,311] name="log"
              arguments: BinaryExpression[312,327] operator="+"
                left: MemberExpression[312,321] computed
                  object: Identifier[312,313] name="o"
                  property: UnaryExpression[314,320] prefix operator="void"
                    argument: Literal[319,320] value=0 raw="0"
                right: MemberExpression[324,327]
                  object: Identifier[324,325] name="o"
                  property: Identifier[326,327] name="n"
  body[4]: ExpressionStatement[336,417]
    expression: CallExpression[336,416]
      callee: FunctionExpression[337,410]
        params: Identifier[347,356] name="undefined"
        body: BlockStatement[358,410]
          body: ExpressionStatement[361,408]
            expression: CallExpression[361,407]
              callee: MemberExpression[361,372]
                object: Identifier[361,368] name="console"
                property: Identifier[369,372] name="log"
              arguments: MemberExpression[373,406] computed
                object: ObjectExpression[373,395]
                  properties[0]: Property[375,387] kind="init"
                    key: Identifier[375,384] name="undefined"
                    value: Literal[386,387] value=1 raw="1"
                  properties[1]: Property[389,393] kind="init"
                    key: Identifier[389,390] name="x"
                    value: Literal[392,393] value=2 raw="2"
                property: Identifier[396,405] name="undefined"
      arguments: Literal[412,415] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
console.log({ null: 1 }[null], { [null]: 2 }.null, { undefined: 3 }[void 0]);
console.log(
  { true: 4 }[true],
  { 1e3: 5 }[1e3],
  { [void 0]: 6, b: 7 }.undefined
);
(
  function () {
    var o = {};
    o[null] = 1;
    o.x = 2;
    console.log(o[null] + o.x);
  }
)();
(
  function () {
    var o = { [void 0]: "u", n: "n" };
    console.log(o[void 0] + o.n);
  }
)();
(
  function (undefined) {
    console.log({ undefined: 1, x: 2 }[undefined]);
  }
)("x");
```

## prints {"mode":"minify"}: code

```
console.log({null:1}[null],{[null]:2}.null,{undefined:3}[void 0]);console.log({true:4}[true],{1e3:5}[1e3],{[void 0]:6,b:7}.undefined);(function(){var o={};o[null]=1;o.x=2;console.log(o[null]+o.x)})();(function(){var o={[void 0]:"u",n:"n"};console.log(o[void 0]+o.n)})();(function(undefined){console.log({undefined:1,x:2}[undefined])})("x");
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(1,2,3),console.log(4,5,6),console.log(3),console.log("un"),console.log(2);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(1,2,3),console.log(4,5,6),console.log(3),console.log("un"),console.log(2);
```

## prints {"mode":"copy"}: code

```
console.log({ null: 1 }[null], { [null]: 2 }.null, { undefined: 3 }[void 0]);
console.log({ true: 4 }[true], { 1e3: 5 }[1000], { [void 0]: 6, b: 7 }.undefined);
(function () {
	var o = {};
	o[null] = 1;
	o.x = 2;
	console.log(o[null] + o.x);
})();
(function () {
	var o = { [void 0]: "u", n: "n" };
	console.log(o[void 0] + o.n);
})();
(function (undefined) {
	console.log({ undefined: 1, x: 2 }[undefined]);
})("x");

```
