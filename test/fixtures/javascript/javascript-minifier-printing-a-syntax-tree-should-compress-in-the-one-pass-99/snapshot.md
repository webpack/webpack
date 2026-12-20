## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[15,18] name[19,20] =[21,22] name[23,27] ,[27,28] name[29,30] =[31,32] name[33,34] .[34,35] name[35,36] ,[36,37] name[38,39] =[40,41] [[42,43] num[43,44] ][44,45] .[45,46] name[46,52] ,[52,53] name[54,55] =[56,57] {[58,59] }[59,60] .[60,61] name[61,62] ,[62,63] name[64,65] =[66,67] {[68,69] name[70,73] name[74,75] ([75,76] )[76,77] {[77,78] }[78,79] }[80,81] .[81,82] name[82,83] ,[83,84] name[85,86] =[87,88] typeof[89,95] name[96,97] ,[97,98] name[99,100] =[101,102] [[103,104] ...[104,107] name[107,108] ][108,109] ,[109,110] name[111,112] =[113,114] {[115,116] ...[117,120] name[120,121] }[122,123] ,[123,124] name[125,126] =[127,128] name[129,137] .[137,138] name[138,147] ,[147,148] name[149,150] =[151,152] ([153,154] function[154,162] ([162,163] )[163,164] {[164,165] }[165,166] )[166,167] .[167,168] name[168,177] ,[177,178] name[179,180] =[181,182] name[183,184] ?.[184,186] name[186,187] ,[187,188] name[189,191] =[192,193] null[194,198] .[198,199] name[199,200] ,[200,201] name[202,203] =[204,205] {[206,207] ...[208,211] {[211,212] name[213,214] :[214,215] num[216,217] }[218,219] }[220,221] .[221,222] name[222,223] ,[223,224] name[225,226] =[227,228] ([229,230] name[230,231] ,[231,232] {[233,234] }[234,235] )[235,236] .[236,237] name[237,238] ,[238,239] name[240,241] =[242,243] ([244,245] name[245,246] ?[247,248] {[249,250] }[250,251] :[252,253] [[254,255] ][255,256] )[256,257] .[257,258] name[258,259] ,[259,260] name[261,262] =[263,264] ([265,266] void[266,270] num[271,272] )[272,273] .[273,274] name[274,275] ,[275,276] name[277,278] =[279,280] ([281,282] name[282,283] =[284,285] {[286,287] }[287,288] )[288,289] .[289,290] name[290,291] ,[291,292] name[293,294] =[295,296] ([297,298] name[298,299] _=[300,303] {[304,305] }[305,306] )[306,307] .[307,308] name[308,309] ,[309,310] name[311,312] =[313,314] ([315,316] name[316,317] ?[318,319] num[320,321] :[322,323] num[324,325] )[325,326] .[326,327] name[327,328] ,[328,329] name[330,331] =[332,333] name[334,335] .[335,336] name[336,337] .[337,338] name[338,347] ;[347,348] }[349,350] end=350
```

## parses: tree

```
Program[0,350] sourceType="module"
  body: FunctionDeclaration[0,350]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="o"
    body: BlockStatement[13,350]
      body: VariableDeclaration[15,348] kind="var"
        declarations[0]: VariableDeclarator[19,27]
          id: Identifier[19,20] name="a"
          init: Identifier[23,27] name="Math"
        declarations[1]: VariableDeclarator[29,36]
          id: Identifier[29,30] name="b"
          init: MemberExpression[33,36]
            object: Identifier[33,34] name="o"
            property: Identifier[35,36] name="x"
        declarations[2]: VariableDeclarator[38,52]
          id: Identifier[38,39] name="c"
          init: MemberExpression[42,52]
            object: ArrayExpression[42,45]
              elements: Literal[43,44] value=1 raw="1"
            property: Identifier[46,52] name="length"
        declarations[3]: VariableDeclarator[54,62]
          id: Identifier[54,55] name="d"
          init: MemberExpression[58,62]
            object: ObjectExpression[58,60]
            property: Identifier[61,62] name="x"
        declarations[4]: VariableDeclarator[64,83]
          id: Identifier[64,65] name="e"
          init: MemberExpression[68,83]
            object: ObjectExpression[68,81]
              properties: Property[70,79] kind="get"
                key: Identifier[74,75] name="x"
                value: FunctionExpression[75,79]
                  body: BlockStatement[77,79]
            property: Identifier[82,83] name="x"
        declarations[5]: VariableDeclarator[85,97]
          id: Identifier[85,86] name="h"
          init: UnaryExpression[89,97] prefix operator="typeof"
            argument: Identifier[96,97] name="q"
        declarations[6]: VariableDeclarator[99,109]
          id: Identifier[99,100] name="i"
          init: ArrayExpression[103,109]
            elements: SpreadElement[104,108]
              argument: Identifier[107,108] name="o"
        declarations[7]: VariableDeclarator[111,123]
          id: Identifier[111,112] name="j"
          init: ObjectExpression[115,123]
            properties: SpreadElement[117,121]
              argument: Identifier[120,121] name="o"
        declarations[8]: VariableDeclarator[125,147]
          id: Identifier[125,126] name="m"
          init: MemberExpression[129,147]
            object: Identifier[129,137] name="Function"
            property: Identifier[138,147] name="prototype"
        declarations[9]: VariableDeclarator[149,177]
          id: Identifier[149,150] name="n"
          init: MemberExpression[153,177]
            object: FunctionExpression[154,166]
              body: BlockStatement[164,166]
            property: Identifier[168,177] name="prototype"
        declarations[10]: VariableDeclarator[179,187]
          id: Identifier[179,180] name="p"
          init: ChainExpression[183,187]
            expression: MemberExpression[183,187] optional
              object: Identifier[183,184] name="o"
              property: Identifier[186,187] name="x"
        declarations[11]: VariableDeclarator[189,200]
          id: Identifier[189,191] name="q2"
          init: MemberExpression[194,200]
            object: Literal[194,198] raw="null"
            property: Identifier[199,200] name="x"
        declarations[12]: VariableDeclarator[202,223]
          id: Identifier[202,203] name="r"
          init: MemberExpression[206,223]
            object: ObjectExpression[206,221]
              properties: SpreadElement[208,219]
                argument: ObjectExpression[211,219]
                  properties: Property[213,217] kind="init"
                    key: Identifier[213,214] name="a"
                    value: Literal[216,217] value=1 raw="1"
            property: Identifier[222,223] name="a"
        declarations[13]: VariableDeclarator[225,238]
          id: Identifier[225,226] name="s"
          init: MemberExpression[229,238]
            object: SequenceExpression[230,235]
              expressions[0]: Identifier[230,231] name="o"
              expressions[1]: ObjectExpression[233,235]
            property: Identifier[237,238] name="x"
        declarations[14]: VariableDeclarator[240,259]
          id: Identifier[240,241] name="t"
          init: MemberExpression[244,259]
            object: ConditionalExpression[245,256]
              test: Identifier[245,246] name="o"
              consequent: ObjectExpression[249,251]
              alternate: ArrayExpression[254,256]
            property: Identifier[258,259] name="x"
        declarations[15]: VariableDeclarator[261,275]
          id: Identifier[261,262] name="u"
          init: MemberExpression[265,275]
            object: UnaryExpression[266,272] prefix operator="void"
              argument: Literal[271,272] value=0 raw="0"
            property: Identifier[274,275] name="x"
        declarations[16]: VariableDeclarator[277,291]
          id: Identifier[277,278] name="v"
          init: MemberExpression[281,291]
            object: AssignmentExpression[282,288] operator="="
              left: Identifier[282,283] name="o"
              right: ObjectExpression[286,288]
            property: Identifier[290,291] name="x"
        declarations[17]: VariableDeclarator[293,309]
          id: Identifier[293,294] name="w"
          init: MemberExpression[297,309]
            object: AssignmentExpression[298,306] operator="&&="
              left: Identifier[298,299] name="o"
              right: ObjectExpression[304,306]
            property: Identifier[308,309] name="x"
        declarations[18]: VariableDeclarator[311,328]
          id: Identifier[311,312] name="y"
          init: MemberExpression[315,328]
            object: ConditionalExpression[316,325]
              test: Identifier[316,317] name="o"
              consequent: Literal[320,321] value=1 raw="1"
              alternate: Literal[324,325] value=2 raw="2"
            property: Identifier[327,328] name="x"
        declarations[19]: VariableDeclarator[330,347]
          id: Identifier[330,331] name="z"
          init: MemberExpression[334,347]
            object: MemberExpression[334,337]
              object: Identifier[334,335] name="o"
              property: Identifier[336,337] name="y"
            property: Identifier[338,347] name="prototype"
```

## prints {"mode":"beautify"}: code

```
function f(o) {
  var a = Math,
  b = o.x,
  c = [1].length,
  d = {}.x,
  e = { get x() {} }.x,
  h = typeof q,
  i = [...o],
  j = { ...o },
  m = Function.prototype,
  n = function () {}.prototype,
  p = o?.x,
  q2 = null.x,
  r = { ...{ a: 1 } }.a,
  s = (o, {}).x,
  t = (o ? {} : []).x,
  u = (void 0).x,
  v = (o = {}).x,
  w = (o &&= {}).x,
  y = (o ? 1 : 2).x,
  z = o.y.prototype;
}
```

## prints {"mode":"minify"}: code

```
function f(o){var a=Math,b=o.x,c=[1].length,d={}.x,e={get x(){}}.x,h=typeof q,i=[...o],j={...o},m=Function.prototype,n=function(){}.prototype,p=o?.x,q2=null.x,r={...{a:1}}.a,s=(o,{}).x,t=(o?{}:[]).x,u=(void 0).x,v=(o={}).x,w=(o&&={}).x,y=(o?1:2).x,z=o.y.prototype}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(o){o.x,{get x(){}}.x,[...o],{...o},null.x,(void 0).x,(o={}).x,(o&&={}).x,o.y.prototype}
```

## prints {"mode":"copy"}: code

```
function f(o){ var a = Math, b = o.x, c = [1].length, d = {}.x, e = { get x(){} }.x, h = typeof q, i = [...o], j = { ...o }, m = Function.prototype, n = (function(){}).prototype, p = o?.x, q2 = null.x, r = { ...{ a: 1 } }.a, s = (o, {}).x, t = (o ? {} : []).x, u = (void 0).x, v = (o = {}).x, w = (o &&= {}).x, y = (o ? 1 : 2).x, z = o.y.prototype; }
```
