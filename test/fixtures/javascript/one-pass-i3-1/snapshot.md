## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,15] )[15,16] {[17,18] var[20,23] name[24,29] =[30,31] name[32,33] ;[33,34] return[36,42] function[43,51] ([52,53] )[53,54] {[55,56] return[59,65] name[66,71] ;[71,72] }[74,75] ;[75,76] }[77,78] function[79,87] name[88,93] ([93,94] name[94,95] )[95,96] {[97,98] var[100,103] name[104,109] =[110,111] name[112,113] ;[113,114] return[116,122] ([123,124] )[124,125] =>[126,128] name[129,134] ;[134,135] }[136,137] function[138,146] name[147,155] ([155,156] name[156,157] )[157,158] {[159,160] var[162,165] name[166,171] =[172,173] name[174,175] ;[175,176] function[178,186] name[187,188] ([188,189] )[189,190] {[191,192] return[195,201] name[202,207] ;[207,208] }[210,211] return[213,219] [[220,221] name[221,222] ,[222,223] name[224,225] ][225,226] ;[226,227] }[228,229] function[230,238] name[239,245] ([245,246] name[246,247] )[247,248] {[249,250] var[252,255] name[256,257] =[258,259] function[260,268] ([269,270] )[270,271] {[272,273] return[276,282] name[283,288] ;[288,289] }[291,292] ;[292,293] var[295,298] name[299,304] =[305,306] name[307,308] ;[308,309] return[311,317] [[318,319] name[319,320] ,[320,321] name[322,323] ][323,324] ;[324,325] }[326,327] name[328,335] .[335,336] name[336,339] ([339,340] name[340,344] ([344,345] num[345,346] )[346,347] ([347,348] )[348,349] ,[349,350] name[351,356] ([356,357] num[357,358] )[358,359] ([359,360] )[360,361] ,[361,362] name[363,371] ([371,372] num[372,373] )[373,374] [[374,375] num[375,376] ][376,377] ([377,378] )[378,379] ,[379,380] name[381,387] ([387,388] num[388,389] )[389,390] [[390,391] num[391,392] ][392,393] ([393,394] )[394,395] )[395,396] ;[396,397] end=398
```

## parses: tree

```
Program[0,398] sourceType="module"
  body[0]: FunctionDeclaration[0,78]
    id: Identifier[9,13] name="made"
    params: Identifier[14,15] name="x"
    body: BlockStatement[17,78]
      body[0]: VariableDeclaration[20,34] kind="var"
        declarations: VariableDeclarator[24,33]
          id: Identifier[24,29] name="outer"
          init: Identifier[32,33] name="x"
      body[1]: ReturnStatement[36,76]
        argument: FunctionExpression[43,75]
          body: BlockStatement[55,75]
            body: ReturnStatement[59,72]
              argument: Identifier[66,71] name="outer"
  body[1]: FunctionDeclaration[79,137]
    id: Identifier[88,93] name="arrow"
    params: Identifier[94,95] name="x"
    body: BlockStatement[97,137]
      body[0]: VariableDeclaration[100,114] kind="var"
        declarations: VariableDeclarator[104,113]
          id: Identifier[104,109] name="outer"
          init: Identifier[112,113] name="x"
      body[1]: ReturnStatement[116,135]
        argument: ArrowFunctionExpression[123,134] expression
          body: Identifier[129,134] name="outer"
  body[2]: FunctionDeclaration[138,229]
    id: Identifier[147,155] name="declared"
    params: Identifier[156,157] name="x"
    body: BlockStatement[159,229]
      body[0]: VariableDeclaration[162,176] kind="var"
        declarations: VariableDeclarator[166,175]
          id: Identifier[166,171] name="outer"
          init: Identifier[174,175] name="x"
      body[1]: FunctionDeclaration[178,211]
        id: Identifier[187,188] name="g"
        body: BlockStatement[191,211]
          body: ReturnStatement[195,208]
            argument: Identifier[202,207] name="outer"
      body[2]: ReturnStatement[213,227]
        argument: ArrayExpression[220,226]
          elements[0]: Identifier[221,222] name="g"
          elements[1]: Identifier[224,225] name="g"
  body[3]: FunctionDeclaration[230,327]
    id: Identifier[239,245] name="before"
    params: Identifier[246,247] name="x"
    body: BlockStatement[249,327]
      body[0]: VariableDeclaration[252,293] kind="var"
        declarations: VariableDeclarator[256,292]
          id: Identifier[256,257] name="f"
          init: FunctionExpression[260,292]
            body: BlockStatement[272,292]
              body: ReturnStatement[276,289]
                argument: Identifier[283,288] name="outer"
      body[1]: VariableDeclaration[295,309] kind="var"
        declarations: VariableDeclarator[299,308]
          id: Identifier[299,304] name="outer"
          init: Identifier[307,308] name="x"
      body[2]: ReturnStatement[311,325]
        argument: ArrayExpression[318,324]
          elements[0]: Identifier[319,320] name="f"
          elements[1]: Identifier[322,323] name="f"
  body[4]: ExpressionStatement[328,397]
    expression: CallExpression[328,396]
      callee: MemberExpression[328,339]
        object: Identifier[328,335] name="console"
        property: Identifier[336,339] name="log"
      arguments[0]: CallExpression[340,349]
        callee: CallExpression[340,347]
          callee: Identifier[340,344] name="made"
          arguments: Literal[345,346] value=1 raw="1"
      arguments[1]: CallExpression[351,361]
        callee: CallExpression[351,359]
          callee: Identifier[351,356] name="arrow"
          arguments: Literal[357,358] value=2 raw="2"
      arguments[2]: CallExpression[363,379]
        callee: MemberExpression[363,377] computed
          object: CallExpression[363,374]
            callee: Identifier[363,371] name="declared"
            arguments: Literal[372,373] value=3 raw="3"
          property: Literal[375,376] value=0 raw="0"
      arguments[3]: CallExpression[381,395]
        callee: MemberExpression[381,393] computed
          object: CallExpression[381,390]
            callee: Identifier[381,387] name="before"
            arguments: Literal[388,389] value=4 raw="4"
          property: Literal[391,392] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function made(x) {
  var outer = x;
  return function () {
    return outer;
  };
}
function arrow(x) {
  var outer = x;
  return () => outer;
}
function declared(x) {
  var outer = x;
  function g() {
    return outer;
  }
  return [g, g];
}
function before(x) {
  var f = function () {
    return outer;
  };
  var outer = x;
  return [f, f];
}
console.log(made(1)(), arrow(2)(), declared(3)[0](), before(4)[1]());
```

## prints {"mode":"minify"}: code

```
function made(x){var outer=x;return function(){return outer}}function arrow(x){var outer=x;return()=>outer}function declared(x){var outer=x;function g(){return outer}return[g,g]}function before(x){var f=function(){return outer};var outer=x;return[f,f]}console.log(made(1)(),arrow(2)(),declared(3)[0](),before(4)[1]());
```

## prints {"mode":"copy"}: code

```
function made(x) {
	var outer = x;
	return function () {
		return outer;
	};
}
function arrow(x) {
	var outer = x;
	return () => outer;
}
function declared(x) {
	var outer = x;
	function g() {
		return outer;
	}
	return [g, g];
}
function before(x) {
	var f = function () {
		return outer;
	};
	var outer = x;
	return [f, f];
}
console.log(made(1)(), arrow(2)(), declared(3)[0](), before(4)[1]());

```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
function made(x){return function(){return x}}function arrow(x){return()=>x}function declared(x){var outer=x;function g(){return outer}return[g,g]}function before(x){var f=function(){return outer},outer=x;return[f,f]}console.log(made(1)(),arrow(2)(),declared(3)[0](),before(4)[1]());
```
