## tokenizes: tokens

```
function[0,8] name[9,23] ([23,24] )[24,25] {[26,27] const[29,34] name[35,36] =[37,38] `[39,40] template[40,43] `[43,44] ;[44,45] return[47,53] name[54,55] .[55,56] name[56,62] ;[62,63] }[64,65] function[66,74] name[75,87] ([87,88] )[88,89] {[90,91] const[93,98] name[99,100] =[101,102] `[103,104] template[104,107] `[107,108] ;[108,109] return[111,117] name[118,119] [[119,120] num[120,121] ][121,122] ;[122,123] }[124,125] function[126,134] name[135,150] ([150,151] )[151,152] {[153,154] const[156,161] name[162,163] =[164,165] `[166,167] template[167,170] `[170,171] ;[171,172] return[174,180] name[181,182] [[182,183] num[183,184] ][184,185] ==/!=/===/!==[186,189] string[190,193|191,192]="b" ;[193,194] }[195,196] function[197,205] name[206,227] ([227,228] name[228,229] )[229,230] {[231,232] const[234,239] name[240,241] =[242,243] `[244,245] template[245,246] ${[246,248] name[248,249] }[249,250] template[250,251] `[251,252] ;[252,253] return[255,261] name[262,263] .[263,264] name[264,270] ;[270,271] }[272,273] function[274,282] name[283,295] ([295,296] )[296,297] {[298,299] const[301,306] name[307,308] =[309,310] regexp[311,317|312,315|316,317]=/abc/i ;[317,318] return[320,326] name[327,328] .[328,329] name[329,335] ;[335,336] }[337,338] function[339,347] name[348,364] ([364,365] )[365,366] {[367,368] const[370,375] name[376,377] =[378,379] regexp[380,386|381,384|385,386]=/abc/i ;[386,387] return[389,395] name[396,397] .[397,398] name[398,408] ;[408,409] }[410,411] function[412,420] name[421,433] ([433,434] )[434,435] {[436,437] const[439,444] name[445,446] =[447,448] regexp[449,455|450,453|454,455]=/abc/i ;[455,456] return[458,464] name[465,466] .[466,467] name[467,473] ;[473,474] }[475,476] function[477,485] name[486,499] ([499,500] )[500,501] {[502,503] const[505,510] name[511,512] =[513,514] regexp[515,521|516,519|520,521]=/abc/i ;[521,522] return[524,530] name[531,532] .[532,533] name[533,539] ==/!=/===/!==[540,543] string[544,549|545,548]="abc" ;[549,550] }[551,552] name[553,560] .[560,561] name[561,564] ([564,565] name[567,581] ([581,582] )[582,583] ,[583,584] name[586,598] ([598,599] )[599,600] ,[600,601] name[603,618] ([618,619] )[619,620] ,[620,621] name[623,644] ([644,645] string[645,648|646,647]="b" )[648,649] ,[649,650] name[652,664] ([664,665] )[665,666] ,[666,667] name[669,685] ([685,686] )[686,687] ,[687,688] name[690,702] ([702,703] )[703,704] ,[704,705] name[707,720] ([720,721] )[721,722] )[723,724] ;[724,725] end=726
```

## parses: tree

```
Program[0,726] sourceType="module"
  body[0]: FunctionDeclaration[0,65]
    id: Identifier[9,23] name="templateLength"
    body: BlockStatement[26,65]
      body[0]: VariableDeclaration[29,45] kind="const"
        declarations: VariableDeclarator[35,44]
          id: Identifier[35,36] name="s"
          init: TemplateLiteral[39,44]
            quasis: TemplateElement[40,43] value={"raw":"abc","cooked":"abc"} tail
      body[1]: ReturnStatement[47,63]
        argument: MemberExpression[54,62]
          object: Identifier[54,55] name="s"
          property: Identifier[56,62] name="length"
  body[1]: FunctionDeclaration[66,125]
    id: Identifier[75,87] name="templateChar"
    body: BlockStatement[90,125]
      body[0]: VariableDeclaration[93,109] kind="const"
        declarations: VariableDeclarator[99,108]
          id: Identifier[99,100] name="s"
          init: TemplateLiteral[103,108]
            quasis: TemplateElement[104,107] value={"raw":"abc","cooked":"abc"} tail
      body[1]: ReturnStatement[111,123]
        argument: MemberExpression[118,122] computed
          object: Identifier[118,119] name="s"
          property: Literal[120,121] value=1 raw="1"
  body[2]: FunctionDeclaration[126,196]
    id: Identifier[135,150] name="templateCompare"
    body: BlockStatement[153,196]
      body[0]: VariableDeclaration[156,172] kind="const"
        declarations: VariableDeclarator[162,171]
          id: Identifier[162,163] name="s"
          init: TemplateLiteral[166,171]
            quasis: TemplateElement[167,170] value={"raw":"abc","cooked":"abc"} tail
      body[1]: ReturnStatement[174,194]
        argument: BinaryExpression[181,193] operator="==="
          left: MemberExpression[181,185] computed
            object: Identifier[181,182] name="s"
            property: Literal[183,184] value=1 raw="1"
          right: Literal[190,193] value="b" raw="\"b\""
  body[3]: FunctionDeclaration[197,273]
    id: Identifier[206,227] name="templateInterpolation"
    params: Identifier[228,229] name="x"
    body: BlockStatement[231,273]
      body[0]: VariableDeclaration[234,253] kind="const"
        declarations: VariableDeclarator[240,252]
          id: Identifier[240,241] name="s"
          init: TemplateLiteral[244,252]
            quasis[0]: TemplateElement[245,246] value={"raw":"a","cooked":"a"}
            quasis[1]: TemplateElement[250,251] value={"raw":"c","cooked":"c"} tail
            expressions: Identifier[248,249] name="x"
      body[1]: ReturnStatement[255,271]
        argument: MemberExpression[262,270]
          object: Identifier[262,263] name="s"
          property: Identifier[264,270] name="length"
  body[4]: FunctionDeclaration[274,338]
    id: Identifier[283,295] name="regexpSource"
    body: BlockStatement[298,338]
      body[0]: VariableDeclaration[301,318] kind="const"
        declarations: VariableDeclarator[307,317]
          id: Identifier[307,308] name="r"
          init: Literal[311,317] raw="/abc/i"
      body[1]: ReturnStatement[320,336]
        argument: MemberExpression[327,335]
          object: Identifier[327,328] name="r"
          property: Identifier[329,335] name="source"
  body[5]: FunctionDeclaration[339,411]
    id: Identifier[348,364] name="regexpIgnoreCase"
    body: BlockStatement[367,411]
      body[0]: VariableDeclaration[370,387] kind="const"
        declarations: VariableDeclarator[376,386]
          id: Identifier[376,377] name="r"
          init: Literal[380,386] raw="/abc/i"
      body[1]: ReturnStatement[389,409]
        argument: MemberExpression[396,408]
          object: Identifier[396,397] name="r"
          property: Identifier[398,408] name="ignoreCase"
  body[6]: FunctionDeclaration[412,476]
    id: Identifier[421,433] name="regexpGlobal"
    body: BlockStatement[436,476]
      body[0]: VariableDeclaration[439,456] kind="const"
        declarations: VariableDeclarator[445,455]
          id: Identifier[445,446] name="r"
          init: Literal[449,455] raw="/abc/i"
      body[1]: ReturnStatement[458,474]
        argument: MemberExpression[465,473]
          object: Identifier[465,466] name="r"
          property: Identifier[467,473] name="global"
  body[7]: FunctionDeclaration[477,552]
    id: Identifier[486,499] name="regexpCompare"
    body: BlockStatement[502,552]
      body[0]: VariableDeclaration[505,522] kind="const"
        declarations: VariableDeclarator[511,521]
          id: Identifier[511,512] name="r"
          init: Literal[515,521] raw="/abc/i"
      body[1]: ReturnStatement[524,550]
        argument: BinaryExpression[531,549] operator="==="
          left: MemberExpression[531,539]
            object: Identifier[531,532] name="r"
            property: Identifier[533,539] name="source"
          right: Literal[544,549] value="abc" raw="\"abc\""
  body[8]: ExpressionStatement[553,725]
    expression: CallExpression[553,724]
      callee: MemberExpression[553,564]
        object: Identifier[553,560] name="console"
        property: Identifier[561,564] name="log"
      arguments[0]: CallExpression[567,583]
        callee: Identifier[567,581] name="templateLength"
      arguments[1]: CallExpression[586,600]
        callee: Identifier[586,598] name="templateChar"
      arguments[2]: CallExpression[603,620]
        callee: Identifier[603,618] name="templateCompare"
      arguments[3]: CallExpression[623,649]
        callee: Identifier[623,644] name="templateInterpolation"
        arguments: Literal[645,648] value="b" raw="\"b\""
      arguments[4]: CallExpression[652,666]
        callee: Identifier[652,664] name="regexpSource"
      arguments[5]: CallExpression[669,687]
        callee: Identifier[669,685] name="regexpIgnoreCase"
      arguments[6]: CallExpression[690,704]
        callee: Identifier[690,702] name="regexpGlobal"
      arguments[7]: CallExpression[707,722]
        callee: Identifier[707,720] name="regexpCompare"
```

## prints {"mode":"beautify"}: code

```
function templateLength() {
  const s = `abc`;
  return s.length;
}
function templateChar() {
  const s = `abc`;
  return s[1];
}
function templateCompare() {
  const s = `abc`;
  return s[1] === "b";
}
function templateInterpolation(x) {
  const s = `a${x}c`;
  return s.length;
}
function regexpSource() {
  const r = /abc/i;
  return r.source;
}
function regexpIgnoreCase() {
  const r = /abc/i;
  return r.ignoreCase;
}
function regexpGlobal() {
  const r = /abc/i;
  return r.global;
}
function regexpCompare() {
  const r = /abc/i;
  return r.source === "abc";
}
console.log(
  templateLength(),
  templateChar(),
  templateCompare(),
  templateInterpolation("b"),
  regexpSource(),
  regexpIgnoreCase(),
  regexpGlobal(),
  regexpCompare()
);
```

## prints {"mode":"minify"}: code

```
function templateLength(){const s=`abc`;return s.length}function templateChar(){const s=`abc`;return s[1]}function templateCompare(){const s=`abc`;return s[1]==="b"}function templateInterpolation(x){const s=`a${x}c`;return s.length}function regexpSource(){const r=/abc/i;return r.source}function regexpIgnoreCase(){const r=/abc/i;return r.ignoreCase}function regexpGlobal(){const r=/abc/i;return r.global}function regexpCompare(){const r=/abc/i;return r.source==="abc"}console.log(templateLength(),templateChar(),templateCompare(),templateInterpolation("b"),regexpSource(),regexpIgnoreCase(),regexpGlobal(),regexpCompare());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(3,"b",!0,3,"abc",!0,!1,!0);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function templateLength(){return 3}function templateChar(){return"b"}function templateCompare(){return!0}function templateInterpolation(x){return`a${x}c`.length}function regexpSource(){return"abc"}function regexpIgnoreCase(){return!0}function regexpGlobal(){return!1}function regexpCompare(){return!0}console.log(templateLength(),templateChar(),templateCompare(),templateInterpolation("b"),regexpSource(),regexpIgnoreCase(),regexpGlobal(),regexpCompare());
```

## prints {"mode":"copy"}: code

```
function templateLength() {
	const s = `abc`;
	return s.length;
}
function templateChar() {
	const s = `abc`;
	return s[1];
}
function templateCompare() {
	const s = `abc`;
	return s[1] === "b";
}
function templateInterpolation(x) {
	const s = `a${x}c`;
	return s.length;
}
function regexpSource() {
	const r = /abc/i;
	return r.source;
}
function regexpIgnoreCase() {
	const r = /abc/i;
	return r.ignoreCase;
}
function regexpGlobal() {
	const r = /abc/i;
	return r.global;
}
function regexpCompare() {
	const r = /abc/i;
	return r.source === "abc";
}
console.log(
	templateLength(),
	templateChar(),
	templateCompare(),
	templateInterpolation("b"),
	regexpSource(),
	regexpIgnoreCase(),
	regexpGlobal(),
	regexpCompare()
);

```
