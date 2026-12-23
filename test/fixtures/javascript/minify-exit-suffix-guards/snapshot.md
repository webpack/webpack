## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,16] ,[16,17] name[17,18] ,[18,19] name[19,20] )[20,21] {[22,23] if[24,26] ([26,27] name[27,28] )[28,29] return[30,36] name[37,38] ;[38,39] if[40,42] ([42,43] name[43,44] )[44,45] return[46,52] name[53,54] ;[54,55] return[56,62] name[63,64] ;[64,65] }[66,67] function[68,76] name[77,84] ([84,85] name[85,86] ,[86,87] name[87,88] ,[88,89] name[89,90] )[90,91] {[92,93] if[94,96] ([96,97] !/~[97,98] name[98,99] )[99,100] return[101,107] false[108,113] ;[113,114] if[115,117] ([117,118] name[118,119] )[119,120] return[121,127] false[128,133] ;[133,134] return[135,141] name[142,143] ;[143,144] }[145,146] function[147,155] name[156,162] ([162,163] name[163,164] ,[164,165] name[165,166] ,[166,167] name[167,168] )[168,169] {[170,171] if[172,174] ([174,175] name[175,176] )[176,177] throw[178,183] name[184,185] ;[185,186] if[187,189] ([189,190] name[190,191] )[191,192] throw[193,198] name[199,200] ;[200,201] throw[202,207] name[208,209] ;[209,210] }[211,212] var[213,216] name[217,218] =[218,219] num[219,220] ,[220,221] name[221,222] =[222,223] num[223,224] ,[224,225] name[225,226] =[226,227] num[227,228] ;[228,229] function[230,238] name[239,250] ([250,251] )[251,252] {[253,254] if[255,257] ([257,258] name[258,259] )[259,260] return[261,267] name[268,269] ;[269,270] if[271,273] ([273,274] name[274,275] )[275,276] return[277,283] name[284,285] ;[285,286] return[287,293] name[294,295] ;[295,296] }[297,298] function[299,307] name[308,318] ([318,319] )[319,320] {[321,322] if[323,325] ([325,326] name[326,327] )[327,328] return[329,335] name[336,337] ;[337,338] if[339,341] ([341,342] name[342,343] )[343,344] name[345,346] =[346,347] name[347,348] ;[348,349] else[350,354] name[355,356] =[356,357] num[357,358] ;[358,359] return[360,366] name[367,368] ;[368,369] }[370,371] name[372,379] .[379,380] name[380,383] ([383,384] name[384,389] ([389,390] num[390,391] ,[391,392] num[392,393] ,[393,394] num[394,395] )[395,396] ,[396,397] name[397,402] ([402,403] num[403,404] ,[404,405] num[405,406] ,[406,407] num[407,408] )[408,409] ,[409,410] name[410,417] ([417,418] num[418,419] ,[419,420] num[420,421] ,[421,422] num[422,423] )[423,424] ,[424,425] name[425,432] ([432,433] num[433,434] ,[434,435] num[435,436] ,[436,437] num[437,438] )[438,439] ,[439,440] name[440,451] ([451,452] )[452,453] ,[453,454] name[454,464] ([464,465] )[465,466] )[466,467] ;[467,468] try[469,472] {[473,474] name[475,481] ([481,482] num[482,483] ,[483,484] num[484,485] ,[485,486] num[486,487] )[487,488] ;[488,489] }[490,491] catch[492,497] ([497,498] name[498,503] )[503,504] {[505,506] name[507,514] .[514,515] name[515,518] ([518,519] name[519,524] )[524,525] ;[525,526] }[527,528] end=529
```

## parses: tree

```
Program[0,529] sourceType="module"
  body[0]: FunctionDeclaration[0,67]
    id: Identifier[9,14] name="local"
    params[0]: Identifier[15,16] name="a"
    params[1]: Identifier[17,18] name="b"
    params[2]: Identifier[19,20] name="c"
    body: BlockStatement[22,67]
      body[0]: IfStatement[24,39]
        test: Identifier[27,28] name="a"
        consequent: ReturnStatement[30,39]
          argument: Identifier[37,38] name="a"
      body[1]: IfStatement[40,55]
        test: Identifier[43,44] name="b"
        consequent: ReturnStatement[46,55]
          argument: Identifier[53,54] name="b"
      body[2]: ReturnStatement[56,65]
        argument: Identifier[63,64] name="c"
  body[1]: FunctionDeclaration[68,146]
    id: Identifier[77,84] name="boolean"
    params[0]: Identifier[85,86] name="a"
    params[1]: Identifier[87,88] name="b"
    params[2]: Identifier[89,90] name="c"
    body: BlockStatement[92,146]
      body[0]: IfStatement[94,114]
        test: UnaryExpression[97,99] prefix operator="!"
          argument: Identifier[98,99] name="a"
        consequent: ReturnStatement[101,114]
          argument: Literal[108,113] value=false raw="false"
      body[1]: IfStatement[115,134]
        test: Identifier[118,119] name="b"
        consequent: ReturnStatement[121,134]
          argument: Literal[128,133] value=false raw="false"
      body[2]: ReturnStatement[135,144]
        argument: Identifier[142,143] name="c"
  body[2]: FunctionDeclaration[147,212]
    id: Identifier[156,162] name="abrupt"
    params[0]: Identifier[163,164] name="a"
    params[1]: Identifier[165,166] name="b"
    params[2]: Identifier[167,168] name="c"
    body: BlockStatement[170,212]
      body[0]: IfStatement[172,186]
        test: Identifier[175,176] name="a"
        consequent: ThrowStatement[178,186]
          argument: Identifier[184,185] name="a"
      body[1]: IfStatement[187,201]
        test: Identifier[190,191] name="b"
        consequent: ThrowStatement[193,201]
          argument: Identifier[199,200] name="b"
      body[2]: ThrowStatement[202,210]
        argument: Identifier[208,209] name="c"
  body[3]: VariableDeclaration[213,229] kind="var"
    declarations[0]: VariableDeclarator[217,220]
      id: Identifier[217,218] name="a"
      init: Literal[219,220] value=0 raw="0"
    declarations[1]: VariableDeclarator[221,224]
      id: Identifier[221,222] name="b"
      init: Literal[223,224] value=1 raw="1"
    declarations[2]: VariableDeclarator[225,228]
      id: Identifier[225,226] name="c"
      init: Literal[227,228] value=2 raw="2"
  body[4]: FunctionDeclaration[230,298]
    id: Identifier[239,250] name="globalChain"
    body: BlockStatement[253,298]
      body[0]: IfStatement[255,270]
        test: Identifier[258,259] name="a"
        consequent: ReturnStatement[261,270]
          argument: Identifier[268,269] name="a"
      body[1]: IfStatement[271,286]
        test: Identifier[274,275] name="b"
        consequent: ReturnStatement[277,286]
          argument: Identifier[284,285] name="b"
      body[2]: ReturnStatement[287,296]
        argument: Identifier[294,295] name="c"
  body[5]: FunctionDeclaration[299,371]
    id: Identifier[308,318] name="middleElse"
    body: BlockStatement[321,371]
      body[0]: IfStatement[323,338]
        test: Identifier[326,327] name="a"
        consequent: ReturnStatement[329,338]
          argument: Identifier[336,337] name="a"
      body[1]: IfStatement[339,359]
        test: Identifier[342,343] name="b"
        consequent: ExpressionStatement[345,349]
          expression: AssignmentExpression[345,348] operator="="
            left: Identifier[345,346] name="c"
            right: Identifier[347,348] name="b"
        alternate: ExpressionStatement[355,359]
          expression: AssignmentExpression[355,358] operator="="
            left: Identifier[355,356] name="c"
            right: Literal[357,358] value=0 raw="0"
      body[2]: ReturnStatement[360,369]
        argument: Identifier[367,368] name="c"
  body[6]: ExpressionStatement[372,468]
    expression: CallExpression[372,467]
      callee: MemberExpression[372,383]
        object: Identifier[372,379] name="console"
        property: Identifier[380,383] name="log"
      arguments[0]: CallExpression[384,396]
        callee: Identifier[384,389] name="local"
        arguments[0]: Literal[390,391] value=0 raw="0"
        arguments[1]: Literal[392,393] value=1 raw="1"
        arguments[2]: Literal[394,395] value=2 raw="2"
      arguments[1]: CallExpression[397,409]
        callee: Identifier[397,402] name="local"
        arguments[0]: Literal[403,404] value=1 raw="1"
        arguments[1]: Literal[405,406] value=0 raw="0"
        arguments[2]: Literal[407,408] value=2 raw="2"
      arguments[2]: CallExpression[410,424]
        callee: Identifier[410,417] name="boolean"
        arguments[0]: Literal[418,419] value=0 raw="0"
        arguments[1]: Literal[420,421] value=1 raw="1"
        arguments[2]: Literal[422,423] value=2 raw="2"
      arguments[3]: CallExpression[425,439]
        callee: Identifier[425,432] name="boolean"
        arguments[0]: Literal[433,434] value=1 raw="1"
        arguments[1]: Literal[435,436] value=0 raw="0"
        arguments[2]: Literal[437,438] value=2 raw="2"
      arguments[4]: CallExpression[440,453]
        callee: Identifier[440,451] name="globalChain"
      arguments[5]: CallExpression[454,466]
        callee: Identifier[454,464] name="middleElse"
  body[7]: TryStatement[469,528]
    block: BlockStatement[473,491]
      body: ExpressionStatement[475,489]
        expression: CallExpression[475,488]
          callee: Identifier[475,481] name="abrupt"
          arguments[0]: Literal[482,483] value=0 raw="0"
          arguments[1]: Literal[484,485] value=0 raw="0"
          arguments[2]: Literal[486,487] value=3 raw="3"
    handler: CatchClause[492,528]
      param: Identifier[498,503] name="error"
      body: BlockStatement[505,528]
        body: ExpressionStatement[507,526]
          expression: CallExpression[507,525]
            callee: MemberExpression[507,518]
              object: Identifier[507,514] name="console"
              property: Identifier[515,518] name="log"
            arguments: Identifier[519,524] name="error"
```

## prints {"mode":"beautify"}: code

```
function local(a, b, c) {
  if (a) return a;
  if (b) return b;
  return c;
}
function boolean(a, b, c) {
  if (!a) return false;
  if (b) return false;
  return c;
}
function abrupt(a, b, c) {
  if (a) throw a;
  if (b) throw b;
  throw c;
}
var a = 0, b = 1, c = 2;
function globalChain() {
  if (a) return a;
  if (b) return b;
  return c;
}
function middleElse() {
  if (a) return a;
  if (b) c = b; else c = 0;
  return c;
}
console.log(
  local(0, 1, 2),
  local(1, 0, 2),
  boolean(0, 1, 2),
  boolean(1, 0, 2),
  globalChain(),
  middleElse()
);
try {
  abrupt(0, 0, 3);
} catch (error) {
  console.log(error);
}
```

## prints {"mode":"minify"}: code

```
function local(a,b,c){if(a)return a;if(b)return b;return c}function boolean(a,b,c){if(!a)return false;if(b)return false;return c}function abrupt(a,b,c){if(a)throw a;if(b)throw b;throw c}var a=0,b=1,c=2;function globalChain(){if(a)return a;if(b)return b;return c}function middleElse(){if(a)return a;if(b)c=b;else c=0;return c}console.log(local(0,1,2),local(1,0,2),boolean(0,1,2),boolean(1,0,2),globalChain(),middleElse());try{abrupt(0,0,3)}catch(error){console.log(error)}
```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":false}: code

```
function local(a,b,c){return a?a:b||c}function boolean(a,b,c){return!!a&&!b&&c}function abrupt(a,b,c){throw a?a:b?b:c}var a=0,b=1,c=2;function globalChain(){return a?a:b||c}function middleElse(){return a?a:(c=b||0,c)}console.log(local(0,1,2),local(1,0,2),boolean(0,1,2),boolean(1,0,2),globalChain(),middleElse());try{abrupt(0,0,3)}catch(error){console.log(error)}
```

## prints {"mode":"copy"}: code

```
function local(a,b,c) { if(a) return a; if(b) return b; return c; }
function boolean(a,b,c) { if(!a) return false; if(b) return false; return c; }
function abrupt(a,b,c) { if(a) throw a; if(b) throw b; throw c; }
var a=0,b=1,c=2;
function globalChain() { if(a) return a; if(b) return b; return c; }
function middleElse() { if(a) return a; if(b) c=b; else c=0; return c; }
console.log(local(0,1,2),local(1,0,2),boolean(0,1,2),boolean(1,0,2),globalChain(),middleElse());
try { abrupt(0,0,3); } catch(error) { console.log(error); }

```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":false,"ecma":2020}: code

```
function local(a,b,c){return a?a:b||c}function boolean(a,b,c){return!!a&&!b&&c}function abrupt(a,b,c){throw a?a:b?b:c}var a=0,b=1,c=2;function globalChain(){return a?a:b||c}function middleElse(){return a?a:(c=b||0,c)}console.log(local(0,1,2),local(1,0,2),boolean(0,1,2),boolean(1,0,2),globalChain(),middleElse());try{abrupt(0,0,3)}catch(error){console.log(error)}
```

## prints {"mode":"minify","compress":{"ecma":2020,"if_return":false},"mangle":false,"ecma":2020}: code

```
function local(a,b,c){return a?a:b||c}function boolean(a,b,c){return!!a&&!b&&c}function abrupt(a,b,c){throw a?a:b?b:c}var a=0,b=1,c=2;function globalChain(){return a?a:b||c}function middleElse(){return a?a:(c=b||0,c)}console.log(local(0,1,2),local(1,0,2),boolean(0,1,2),boolean(1,0,2),globalChain(),middleElse());try{abrupt(0,0,3)}catch(error){console.log(error)}
```

## prints {"mode":"minify","compress":{"ecma":2020,"conditionals":false},"mangle":false,"ecma":2020}: code

```
function local(a,b,c){if(a)return a;if(b)return b;return c}function boolean(a,b,c){if(!a||b)return!1;return c}function abrupt(a,b,c){if(a)throw a;if(b)throw b;throw c}var a=0,b=1,c=2;function globalChain(){if(a)return a;if(b)return b;return c}function middleElse(){if(a)return a;if(b)c=b;else c=0;return c}console.log(local(0,1,2),local(1,0,2),boolean(0,1,2),boolean(1,0,2),globalChain(),middleElse());try{abrupt(0,0,3)}catch(error){console.log(error)}
```

## prints {"mode":"minify","compress":{"ecma":2020,"sequences":false},"mangle":false,"ecma":2020}: code

```
function local(a,b,c){return a?a:b||c}function boolean(a,b,c){return!!a&&!b&&c}function abrupt(a,b,c){throw a?a:b?b:c}var a=0,b=1,c=2;function globalChain(){return a?a:b||c}function middleElse(){return a?a:(c=b||0,c)}console.log(local(0,1,2),local(1,0,2),boolean(0,1,2),boolean(1,0,2),globalChain(),middleElse());try{abrupt(0,0,3)}catch(error){console.log(error)}
```
