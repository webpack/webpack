## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] function[12,20] ([21,22] name[22,23] )[23,24] {[25,26] return[28,34] ([35,36] ([36,37] name[37,38] )[38,39] =>[40,42] name[43,44] )[44,45] ([45,46] )[46,47] ;[47,48] }[49,50] ;[50,51] name[52,59] .[59,60] name[60,63] ([63,64] name[64,69] ([69,70] )[70,71] ,[71,72] name[73,78] ([78,79] )[79,80] ,[80,81] ([82,83] ([83,84] name[84,85] )[85,86] =>[87,89] name[90,91] )[91,92] ([92,93] )[93,94] )[94,95] ;[95,96] function[97,105] name[106,111] ([111,112] name[112,113] )[113,114] {[115,116] var[118,121] name[122,123] ;[123,124] return[126,132] [[133,134] ([134,135] ([135,136] )[136,137] =>[138,140] name[141,142] )[142,143] ([143,144] )[144,145] ,[145,146] ([147,148] ([148,149] )[149,150] =>[151,153] name[154,155] )[155,156] ([156,157] )[157,158] ,[158,159] ([160,161] ([161,162] name[162,163] )[163,164] =>[165,167] name[168,169] )[169,170] ([170,171] name[171,172] )[172,173] ][173,174] ;[174,175] }[176,177] name[178,185] .[185,186] name[186,189] ([189,190] name[190,195] ([195,196] )[196,197] ,[197,198] name[199,204] ([204,205] num[205,206] )[206,207] )[207,208] ;[208,209] function[210,218] name[219,227] ([227,228] )[228,229] {[230,231] var[233,236] name[237,238] ;[238,239] var[241,244] name[245,251] =[252,253] ([254,255] ([255,256] )[256,257] =>[258,260] name[261,262] )[262,263] ([263,264] )[264,265] ;[265,266] name[268,269] =[270,271] num[272,273] ;[273,274] return[276,282] [[283,284] name[284,290] ,[290,291] ([292,293] ([293,294] )[294,295] =>[296,298] name[299,300] )[300,301] ([301,302] )[302,303] ][303,304] ;[304,305] }[306,307] name[308,315] .[315,316] name[316,319] ([319,320] name[320,328] ([328,329] )[329,330] )[330,331] ;[331,332] end=333
```

## parses: tree

```
Program[0,333] sourceType="module"
  body[0]: VariableDeclaration[0,51] kind="var"
    declarations: VariableDeclarator[4,50]
      id: Identifier[4,9] name="undef"
      init: FunctionExpression[12,50]
        params: Identifier[22,23] name="a"
        body: BlockStatement[25,50]
          body: ReturnStatement[28,48]
            argument: CallExpression[35,47]
              callee: ArrowFunctionExpression[36,44] expression
                params: Identifier[37,38] name="b"
                body: Identifier[43,44] name="b"
  body[1]: ExpressionStatement[52,96]
    expression: CallExpression[52,95]
      callee: MemberExpression[52,63]
        object: Identifier[52,59] name="console"
        property: Identifier[60,63] name="log"
      arguments[0]: CallExpression[64,71]
        callee: Identifier[64,69] name="undef"
      arguments[1]: CallExpression[73,80]
        callee: Identifier[73,78] name="undef"
      arguments[2]: CallExpression[82,94]
        callee: ArrowFunctionExpression[83,91] expression
          params: Identifier[84,85] name="c"
          body: Identifier[90,91] name="c"
  body[2]: FunctionDeclaration[97,177]
    id: Identifier[106,111] name="unset"
    params: Identifier[112,113] name="z"
    body: BlockStatement[115,177]
      body[0]: VariableDeclaration[118,124] kind="var"
        declarations: VariableDeclarator[122,123]
          id: Identifier[122,123] name="u"
      body[1]: ReturnStatement[126,175]
        argument: ArrayExpression[133,174]
          elements[0]: CallExpression[134,145]
            callee: ArrowFunctionExpression[135,142] expression
              body: Identifier[141,142] name="z"
          elements[1]: CallExpression[147,158]
            callee: ArrowFunctionExpression[148,155] expression
              body: Identifier[154,155] name="u"
          elements[2]: CallExpression[160,173]
            callee: ArrowFunctionExpression[161,169] expression
              params: Identifier[162,163] name="v"
              body: Identifier[168,169] name="v"
            arguments: Identifier[171,172] name="z"
  body[3]: ExpressionStatement[178,209]
    expression: CallExpression[178,208]
      callee: MemberExpression[178,189]
        object: Identifier[178,185] name="console"
        property: Identifier[186,189] name="log"
      arguments[0]: CallExpression[190,197]
        callee: Identifier[190,195] name="unset"
      arguments[1]: CallExpression[199,207]
        callee: Identifier[199,204] name="unset"
        arguments: Literal[205,206] value=1 raw="1"
  body[4]: FunctionDeclaration[210,307]
    id: Identifier[219,227] name="setLater"
    body: BlockStatement[230,307]
      body[0]: VariableDeclaration[233,239] kind="var"
        declarations: VariableDeclarator[237,238]
          id: Identifier[237,238] name="w"
      body[1]: VariableDeclaration[241,266] kind="var"
        declarations: VariableDeclarator[245,265]
          id: Identifier[245,251] name="before"
          init: CallExpression[254,265]
            callee: ArrowFunctionExpression[255,262] expression
              body: Identifier[261,262] name="w"
      body[2]: ExpressionStatement[268,274]
        expression: AssignmentExpression[268,273] operator="="
          left: Identifier[268,269] name="w"
          right: Literal[272,273] value=2 raw="2"
      body[3]: ReturnStatement[276,305]
        argument: ArrayExpression[283,304]
          elements[0]: Identifier[284,290] name="before"
          elements[1]: CallExpression[292,303]
            callee: ArrowFunctionExpression[293,300] expression
              body: Identifier[299,300] name="w"
  body[5]: ExpressionStatement[308,332]
    expression: CallExpression[308,331]
      callee: MemberExpression[308,319]
        object: Identifier[308,315] name="console"
        property: Identifier[316,319] name="log"
      arguments: CallExpression[320,330]
        callee: Identifier[320,328] name="setLater"
```

## prints {"mode":"beautify"}: code

```
var undef = function (a) {
  return ((b) => b)();
};
console.log(undef(), undef(), ((c) => c)());
function unset(z) {
  var u;
  return [(() => z)(), (() => u)(), ((v) => v)(z)];
}
console.log(unset(), unset(1));
function setLater() {
  var w;
  var before = (() => w)();
  w = 2;
  return [before, (() => w)()];
}
console.log(setLater());
```

## prints {"mode":"minify"}: code

```
var undef=function(a){return(b=>b)()};console.log(undef(),undef(),(c=>c)());function unset(z){var u;return[(()=>z)(),(()=>u)(),(v=>v)(z)]}console.log(unset(),unset(1));function setLater(){var w;var before=(()=>w)();w=2;return[before,(()=>w)()]}console.log(setLater());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(void 0,void 0,void 0);function unset(z){return[z,void 0,z]}console.log(unset(),unset(1)),console.log(function(){var w,before=w;w=2;return[before,w]}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var undef=function(a){};console.log(undef(),undef(),void 0);function unset(z){return[z,void 0,z]}console.log(unset(),unset(1));function setLater(){var w,before=w;w=2;return[before,w]}console.log(setLater());
```

## prints {"mode":"copy"}: code

```
var undef = function (a) {
	return ((b) => b)();
};
console.log(undef(), undef(), ((c) => c)());
function unset(z) {
	var u;
	return [(() => z)(), (() => u)(), ((v) => v)(z)];
}
console.log(unset(), unset(1));
function setLater() {
	var w;
	var before = (() => w)();
	w = 2;
	return [before, (() => w)()];
}
console.log(setLater());

```
