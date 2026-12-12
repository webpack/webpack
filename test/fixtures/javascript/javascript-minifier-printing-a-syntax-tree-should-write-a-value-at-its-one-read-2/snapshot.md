## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] for[15,18] ([19,20] var[20,23] name[24,25] =[26,27] name[28,31] ,[31,32] name[33,34] =[35,36] name[37,38] ;[38,39] name[40,43] ;[43,44] )[44,45] return[46,52] name[53,54] }[55,56] function[57,65] name[66,67] ([67,68] )[68,69] {[70,71] for[72,75] ([76,77] name[77,80] name[81,82] =[83,84] name[85,88] ,[88,89] name[90,91] =[92,93] name[94,95] ,[95,96] name[97,98] =[99,100] name[101,104] ,[104,105] name[106,107] =[108,109] name[110,111] ;[111,112] name[113,116] ;[116,117] )[117,118] return[119,125] [[126,127] name[127,128] ,[128,129] name[130,131] ][131,132] }[133,134] function[135,143] name[144,145] ([145,146] )[146,147] {[148,149] for[150,153] ([154,155] name[155,158] name[159,160] =[161,162] name[163,166] ([166,167] )[167,168] ,[168,169] name[170,171] =[172,173] name[174,175] ;[175,176] name[177,180] ;[180,181] name[182,183] ++/--[183,185] )[185,186] name[187,190] ([190,191] ([191,192] )[192,193] =>[194,196] name[197,198] )[198,199] }[200,201] function[202,210] name[211,212] ([212,213] )[213,214] {[215,216] for[217,220] ([221,222] name[222,225] name[226,227] =[228,229] name[230,233] ([233,234] )[234,235] ,[235,236] name[237,238] =[239,240] name[241,242] .[242,243] name[243,244] ,[244,245] name[246,247] =[248,249] num[250,251] ;[251,252] name[253,254] ;[254,255] name[256,257] ++/--[257,259] )[259,260] name[261,264] ([264,265] name[265,266] ,[266,267] name[268,269] )[269,270] }[271,272] function[273,281] name[282,283] ([283,284] name[284,285] )[285,286] {[287,288] for[289,292] ([293,294] name[294,297] name[298,299] =[300,301] name[302,303] ,[303,304] name[305,306] =[307,308] name[309,310] ;[310,311] name[312,313] ;[313,314] )[314,315] return[316,322] name[323,324] }[325,326] function[327,335] name[336,337] ([337,338] )[338,339] {[340,341] for[342,345] ([346,347] name[347,350] name[351,352] =[353,354] name[355,358] ([358,359] )[359,360] ,[360,361] name[362,363] =[364,365] name[366,367] ,[367,368] name[369,370] =[371,372] num[373,374] ;[374,375] name[376,377] ;[377,378] name[379,380] ++/--[380,382] )[382,383] name[384,387] ([387,388] name[388,389] )[389,390] }[391,392] end=393
```

## parses: tree

```
Program[0,393] sourceType="module"
  body[0]: FunctionDeclaration[0,56]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,56]
      body: ForStatement[15,54]
        init: VariableDeclaration[20,38] kind="var"
          declarations[0]: VariableDeclarator[24,31]
            id: Identifier[24,25] name="a"
            init: Identifier[28,31] name="foo"
          declarations[1]: VariableDeclarator[33,38]
            id: Identifier[33,34] name="b"
            init: Identifier[37,38] name="a"
        test: Identifier[40,43] name="bar"
        body: ReturnStatement[46,54]
          argument: Identifier[53,54] name="b"
  body[1]: FunctionDeclaration[57,134]
    id: Identifier[66,67] name="g"
    body: BlockStatement[70,134]
      body: ForStatement[72,132]
        init: VariableDeclaration[77,111] kind="let"
          declarations[0]: VariableDeclarator[81,88]
            id: Identifier[81,82] name="a"
            init: Identifier[85,88] name="foo"
          declarations[1]: VariableDeclarator[90,95]
            id: Identifier[90,91] name="b"
            init: Identifier[94,95] name="a"
          declarations[2]: VariableDeclarator[97,104]
            id: Identifier[97,98] name="c"
            init: Identifier[101,104] name="bar"
          declarations[3]: VariableDeclarator[106,111]
            id: Identifier[106,107] name="d"
            init: Identifier[110,111] name="c"
        test: Identifier[113,116] name="baz"
        body: ReturnStatement[119,132]
          argument: ArrayExpression[126,132]
            elements[0]: Identifier[127,128] name="b"
            elements[1]: Identifier[130,131] name="d"
  body[2]: FunctionDeclaration[135,201]
    id: Identifier[144,145] name="h"
    body: BlockStatement[148,201]
      body: ForStatement[150,199]
        init: VariableDeclaration[155,175] kind="let"
          declarations[0]: VariableDeclarator[159,168]
            id: Identifier[159,160] name="a"
            init: CallExpression[163,168]
              callee: Identifier[163,166] name="foo"
          declarations[1]: VariableDeclarator[170,175]
            id: Identifier[170,171] name="b"
            init: Identifier[174,175] name="a"
        test: Identifier[177,180] name="bar"
        update: UpdateExpression[182,185] operator="++"
          argument: Identifier[182,183] name="b"
        body: ExpressionStatement[187,199]
          expression: CallExpression[187,199]
            callee: Identifier[187,190] name="use"
            arguments: ArrowFunctionExpression[191,198] expression
              body: Identifier[197,198] name="b"
  body[3]: FunctionDeclaration[202,272]
    id: Identifier[211,212] name="k"
    body: BlockStatement[215,272]
      body: ForStatement[217,270]
        init: VariableDeclaration[222,251] kind="let"
          declarations[0]: VariableDeclarator[226,235]
            id: Identifier[226,227] name="a"
            init: CallExpression[230,235]
              callee: Identifier[230,233] name="foo"
          declarations[1]: VariableDeclarator[237,244]
            id: Identifier[237,238] name="b"
            init: MemberExpression[241,244]
              object: Identifier[241,242] name="a"
              property: Identifier[243,244] name="x"
          declarations[2]: VariableDeclarator[246,251]
            id: Identifier[246,247] name="c"
            init: Literal[250,251] value=1 raw="1"
        test: Identifier[253,254] name="c"
        update: UpdateExpression[256,259] operator="--"
          argument: Identifier[256,257] name="c"
        body: ExpressionStatement[261,270]
          expression: CallExpression[261,270]
            callee: Identifier[261,264] name="use"
            arguments[0]: Identifier[265,266] name="a"
            arguments[1]: Identifier[268,269] name="b"
  body[4]: FunctionDeclaration[273,326]
    id: Identifier[282,283] name="m"
    params: Identifier[284,285] name="o"
    body: BlockStatement[287,326]
      body: ForStatement[289,324]
        init: VariableDeclaration[294,310] kind="let"
          declarations[0]: VariableDeclarator[298,303]
            id: Identifier[298,299] name="a"
            init: Identifier[302,303] name="o"
          declarations[1]: VariableDeclarator[305,310]
            id: Identifier[305,306] name="b"
            init: Identifier[309,310] name="a"
        test: Identifier[312,313] name="o"
        body: ReturnStatement[316,324]
          argument: Identifier[323,324] name="b"
  body[5]: FunctionDeclaration[327,392]
    id: Identifier[336,337] name="n"
    body: BlockStatement[340,392]
      body: ForStatement[342,390]
        init: VariableDeclaration[347,374] kind="let"
          declarations[0]: VariableDeclarator[351,360]
            id: Identifier[351,352] name="a"
            init: CallExpression[355,360]
              callee: Identifier[355,358] name="foo"
          declarations[1]: VariableDeclarator[362,367]
            id: Identifier[362,363] name="b"
            init: Identifier[366,367] name="a"
          declarations[2]: VariableDeclarator[369,374]
            id: Identifier[369,370] name="c"
            init: Literal[373,374] value=1 raw="1"
        test: Identifier[376,377] name="c"
        update: UpdateExpression[379,382] operator="--"
          argument: Identifier[379,380] name="c"
        body: ExpressionStatement[384,390]
          expression: CallExpression[384,390]
            callee: Identifier[384,387] name="use"
            arguments: Identifier[388,389] name="c"
```

## prints {"mode":"beautify"}: code

```
function f() {
  for (var a = foo, b = a; bar;) return b;
}
function g() {
  for (let a = foo, b = a, c = bar, d = c; baz;) return [b, d];
}
function h() {
  for (let a = foo(), b = a; bar; b++) use(() => b);
}
function k() {
  for (let a = foo(), b = a.x, c = 1; c; c--) use(a, b);
}
function m(o) {
  for (let a = o, b = a; o;) return b;
}
function n() {
  for (let a = foo(), b = a, c = 1; c; c--) use(c);
}
```

## prints {"mode":"minify"}: code

```
function f(){for(var a=foo,b=a;bar;)return b}function g(){for(let a=foo,b=a,c=bar,d=c;baz;)return[b,d]}function h(){for(let a=foo(),b=a;bar;b++)use(()=>b)}function k(){for(let a=foo(),b=a.x,c=1;c;c--)use(a,b)}function m(o){for(let a=o,b=a;o;)return b}function n(){for(let a=foo(),b=a,c=1;c;c--)use(c)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){for(var a=foo;bar;)return a}function g(){for(let o=foo,a=bar;baz;)return[o,a]}function h(){for(let a=foo();bar;a++)use(()=>a)}function k(){for(let o=foo(),a=o.x,f=1;f;f--)use(o,a)}function m(o){for(;o;)return o}function n(){for(let a=foo(),f=1;f;f--)use(f)}
```

## prints {"mode":"copy"}: code

```
function f() { for (var a = foo, b = a; bar;) return b }
function g() { for (let a = foo, b = a, c = bar, d = c; baz;) return [b, d] }
function h() { for (let a = foo(), b = a; bar; b++) use(() => b) }
function k() { for (let a = foo(), b = a.x, c = 1; c; c--) use(a, b) }
function m(o) { for (let a = o, b = a; o;) return b }
function n() { for (let a = foo(), b = a, c = 1; c; c--) use(c) }

```
