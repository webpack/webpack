## tokenizes: tokens

```
const[0,5] name[6,8] =[9,10] ([11,12] name[12,13] )[13,14] =>[15,17] ([18,19] function[19,27] ([28,29] )[29,30] {[31,32] return[34,40] name[41,42] ;[42,43] }[44,45] )[45,46] ([46,47] )[47,48] ;[48,49] const[50,55] name[56,61] =[62,63] ([64,65] name[65,66] )[66,67] =>[68,70] ([71,72] ([72,73] name[73,74] )[74,75] =>[76,78] name[79,80] )[80,81] ([81,82] )[82,83] ;[83,84] const[85,90] name[91,95] =[96,97] ([98,99] name[99,100] )[100,101] =>[102,104] ([105,106] ([106,107] )[107,108] =>[109,111] num[112,113] )[113,114] ([114,115] )[115,116] ;[116,117] const[118,123] name[124,131] =[132,133] ([134,135] name[135,136] )[136,137] =>[138,140] ([141,142] function[142,150] ([151,152] )[152,153] {[154,155] }[155,156] )[156,157] ([157,158] )[158,159] ;[159,160] function[161,169] name[170,175] ([175,176] name[176,177] )[177,178] {[179,180] return[182,188] ([189,190] function[190,198] name[199,200] ([200,201] )[201,202] {[203,204] return[207,213] name[214,215] ;[215,216] }[218,219] )[219,220] ([220,221] )[221,222] ;[222,223] }[224,225] function[226,234] name[235,238] ([238,239] name[239,240] )[240,241] {[242,243] return[245,251] ([252,253] function[253,261] ([262,263] )[263,264] {[265,266] return[269,275] this[276,280] ;[280,281] }[283,284] )[284,285] ([285,286] )[286,287] ;[287,288] }[289,290] var[291,294] name[295,296] =[297,298] num[299,300] ;[300,301] const[302,307] name[308,314] =[315,316] ([317,318] name[318,319] )[319,320] =>[321,323] ([324,325] ([325,326] )[326,327] =>[328,330] name[331,332] )[332,333] ([333,334] )[334,335] ;[335,336] name[337,338] =[339,340] num[341,342] ;[342,343] name[344,351] .[351,352] name[352,355] ([355,356] name[356,358] ([358,359] num[359,360] )[360,361] ,[361,362] name[363,365] ([365,366] string[366,369|367,368]="x" )[369,370] ,[370,371] name[372,377] ([377,378] num[378,379] )[379,380] ,[380,381] name[382,387] ([387,388] num[388,389] )[389,390] ,[390,391] name[392,396] ([396,397] num[397,398] )[398,399] ,[399,400] name[401,405] ([405,406] num[406,407] )[407,408] )[408,409] ;[409,410] name[411,418] .[418,419] name[419,422] ([422,423] name[423,430] ([430,431] num[431,432] )[432,433] ,[433,434] name[435,442] ([442,443] num[443,444] )[444,445] ,[445,446] typeof[447,453] name[454,459] ([459,460] num[460,461] )[461,462] ,[462,463] typeof[464,470] name[471,476] ([476,477] num[477,478] )[478,479] )[479,480] ;[480,481] name[482,489] .[489,490] name[490,493] ([493,494] typeof[494,500] name[501,504] ([504,505] num[505,506] )[506,507] ,[507,508] typeof[509,515] name[516,519] ([519,520] num[520,521] )[521,522] ,[522,523] name[524,530] ([530,531] num[531,532] )[532,533] ,[533,534] name[535,541] ([541,542] num[542,543] )[543,544] )[544,545] ;[545,546] end=547
```

## parses: tree

```
Program[0,547] sourceType="module"
  body[0]: VariableDeclaration[0,49] kind="const"
    declarations: VariableDeclarator[6,48]
      id: Identifier[6,8] name="id"
      init: ArrowFunctionExpression[11,48] expression
        params: Identifier[12,13] name="a"
        body: CallExpression[18,48]
          callee: FunctionExpression[19,45]
            body: BlockStatement[31,45]
              body: ReturnStatement[34,43]
                argument: Identifier[41,42] name="a"
  body[1]: VariableDeclaration[50,84] kind="const"
    declarations: VariableDeclarator[56,83]
      id: Identifier[56,61] name="undef"
      init: ArrowFunctionExpression[64,83] expression
        params: Identifier[65,66] name="a"
        body: CallExpression[71,83]
          callee: ArrowFunctionExpression[72,80] expression
            params: Identifier[73,74] name="a"
            body: Identifier[79,80] name="a"
  body[2]: VariableDeclaration[85,117] kind="const"
    declarations: VariableDeclarator[91,116]
      id: Identifier[91,95] name="five"
      init: ArrowFunctionExpression[98,116] expression
        params: Identifier[99,100] name="a"
        body: CallExpression[105,116]
          callee: ArrowFunctionExpression[106,113] expression
            body: Literal[112,113] value=5 raw="5"
  body[3]: VariableDeclaration[118,160] kind="const"
    declarations: VariableDeclarator[124,159]
      id: Identifier[124,131] name="nothing"
      init: ArrowFunctionExpression[134,159] expression
        params: Identifier[135,136] name="a"
        body: CallExpression[141,159]
          callee: FunctionExpression[142,156]
            body: BlockStatement[154,156]
  body[4]: FunctionDeclaration[161,225]
    id: Identifier[170,175] name="named"
    params: Identifier[176,177] name="a"
    body: BlockStatement[179,225]
      body: ReturnStatement[182,223]
        argument: CallExpression[189,222]
          callee: FunctionExpression[190,219]
            id: Identifier[199,200] name="a"
            body: BlockStatement[203,219]
              body: ReturnStatement[207,216]
                argument: Identifier[214,215] name="a"
  body[5]: FunctionDeclaration[226,290]
    id: Identifier[235,238] name="own"
    params: Identifier[239,240] name="a"
    body: BlockStatement[242,290]
      body: ReturnStatement[245,288]
        argument: CallExpression[252,287]
          callee: FunctionExpression[253,284]
            body: BlockStatement[265,284]
              body: ReturnStatement[269,281]
                argument: ThisExpression[276,280]
  body[6]: VariableDeclaration[291,301] kind="var"
    declarations: VariableDeclarator[295,300]
      id: Identifier[295,296] name="g"
      init: Literal[299,300] value=1 raw="1"
  body[7]: VariableDeclaration[302,336] kind="const"
    declarations: VariableDeclarator[308,335]
      id: Identifier[308,314] name="global"
      init: ArrowFunctionExpression[317,335] expression
        params: Identifier[318,319] name="a"
        body: CallExpression[324,335]
          callee: ArrowFunctionExpression[325,332] expression
            body: Identifier[331,332] name="g"
  body[8]: ExpressionStatement[337,343]
    expression: AssignmentExpression[337,342] operator="="
      left: Identifier[337,338] name="g"
      right: Literal[341,342] value=2 raw="2"
  body[9]: ExpressionStatement[344,410]
    expression: CallExpression[344,409]
      callee: MemberExpression[344,355]
        object: Identifier[344,351] name="console"
        property: Identifier[352,355] name="log"
      arguments[0]: CallExpression[356,361]
        callee: Identifier[356,358] name="id"
        arguments: Literal[359,360] value=1 raw="1"
      arguments[1]: CallExpression[363,370]
        callee: Identifier[363,365] name="id"
        arguments: Literal[366,369] value="x" raw="\"x\""
      arguments[2]: CallExpression[372,380]
        callee: Identifier[372,377] name="undef"
        arguments: Literal[378,379] value=3 raw="3"
      arguments[3]: CallExpression[382,390]
        callee: Identifier[382,387] name="undef"
        arguments: Literal[388,389] value=4 raw="4"
      arguments[4]: CallExpression[392,399]
        callee: Identifier[392,396] name="five"
        arguments: Literal[397,398] value=1 raw="1"
      arguments[5]: CallExpression[401,408]
        callee: Identifier[401,405] name="five"
        arguments: Literal[406,407] value=2 raw="2"
  body[10]: ExpressionStatement[411,481]
    expression: CallExpression[411,480]
      callee: MemberExpression[411,422]
        object: Identifier[411,418] name="console"
        property: Identifier[419,422] name="log"
      arguments[0]: CallExpression[423,433]
        callee: Identifier[423,430] name="nothing"
        arguments: Literal[431,432] value=1 raw="1"
      arguments[1]: CallExpression[435,445]
        callee: Identifier[435,442] name="nothing"
        arguments: Literal[443,444] value=2 raw="2"
      arguments[2]: UnaryExpression[447,462] prefix operator="typeof"
        argument: CallExpression[454,462]
          callee: Identifier[454,459] name="named"
          arguments: Literal[460,461] value=1 raw="1"
      arguments[3]: UnaryExpression[464,479] prefix operator="typeof"
        argument: CallExpression[471,479]
          callee: Identifier[471,476] name="named"
          arguments: Literal[477,478] value=2 raw="2"
  body[11]: ExpressionStatement[482,546]
    expression: CallExpression[482,545]
      callee: MemberExpression[482,493]
        object: Identifier[482,489] name="console"
        property: Identifier[490,493] name="log"
      arguments[0]: UnaryExpression[494,507] prefix operator="typeof"
        argument: CallExpression[501,507]
          callee: Identifier[501,504] name="own"
          arguments: Literal[505,506] value=1 raw="1"
      arguments[1]: UnaryExpression[509,522] prefix operator="typeof"
        argument: CallExpression[516,522]
          callee: Identifier[516,519] name="own"
          arguments: Literal[520,521] value=2 raw="2"
      arguments[2]: CallExpression[524,533]
        callee: Identifier[524,530] name="global"
        arguments: Literal[531,532] value=1 raw="1"
      arguments[3]: CallExpression[535,544]
        callee: Identifier[535,541] name="global"
        arguments: Literal[542,543] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
const id = (a) => function () {
  return a;
}();
const undef = (a) => ((a) => a)();
const five = (a) => (() => 5)();
const nothing = (a) => function () {}();
function named(a) {
  return function a() {
    return a;
  }();
}
function own(a) {
  return function () {
    return this;
  }();
}
var g = 1;
const global = (a) => (() => g)();
g = 2;
console.log(id(1), id("x"), undef(3), undef(4), five(1), five(2));
console.log(nothing(1), nothing(2), typeof named(1), typeof named(2));
console.log(typeof own(1), typeof own(2), global(1), global(2));
```

## prints {"mode":"minify"}: code

```
const id=a=>function(){return a}();const undef=a=>(a=>a)();const five=a=>(()=>5)();const nothing=a=>function(){}();function named(a){return function a(){return a}()}function own(a){return function(){return this}()}var g=1;const global=a=>(()=>g)();g=2;console.log(id(1),id("x"),undef(3),undef(4),five(1),five(2));console.log(nothing(1),nothing(2),typeof named(1),typeof named(2));console.log(typeof own(1),typeof own(2),global(1),global(2));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function named(a){return function a(){return a}()}function own(a){return function(){return this}()}var g=1;let global=a=>g;g=2,console.log(1,"x",void 0,void 0,5,5),console.log(void 0,void 0,typeof named(),typeof named()),console.log(typeof own(),typeof own(),global(),global());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const id=a=>a,undef=a=>{},five=a=>5,nothing=a=>{};function named(a){return function a(){return a}()}function own(a){return function(){return this}()}var g=1;const global=a=>g;g=2,console.log(id(1),id("x"),undef(),undef(),five(),five()),console.log(nothing(),nothing(),typeof named(1),typeof named(2)),console.log(typeof own(1),typeof own(2),global(),global());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
function n(n){return function n(){return n}()}function o(n){return function(){return this}()}var t=1;let e=n=>t;t=2,console.log(1,"x",void 0,void 0,5,5),console.log(void 0,void 0,typeof n(),typeof n()),console.log(typeof o(),typeof o(),e(),e());
```

## prints {"mode":"copy"}: code

```
const id = (a) => (function () {
	return a;
})();
const undef = (a) => ((a) => a)();
const five = (a) => (() => 5)();
const nothing = (a) => (function () {})();
function named(a) {
	return (function a() {
		return a;
	})();
}
function own(a) {
	return (function () {
		return this;
	})();
}
var g = 1;
const global = (a) => (() => g)();
g = 2;
console.log(id(1), id("x"), undef(3), undef(4), five(1), five(2));
console.log(nothing(1), nothing(2), typeof named(1), typeof named(2));
console.log(typeof own(1), typeof own(2), global(1), global(2));

```
