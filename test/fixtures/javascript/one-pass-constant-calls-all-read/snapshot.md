## tokenizes: tokens

```
comment[0,78|2,78|0,2]// function[79,87] name[88,89] ([89,90] )[90,91] {[92,93] }[93,94] function[95,103] name[104,105] ([105,106] )[106,107] {[108,109] return[111,117] string[118,123|119,122]="foo" ;[123,124] }[125,126] name[127,134] .[134,135] name[135,138] ([138,139] ([139,140] name[140,141] ([141,142] )[142,143] ||[144,146] true[147,151] )[151,152] ||[153,155] name[156,157] ([157,158] )[158,159] )[159,160] ;[160,161] name[162,169] .[169,170] name[170,173] ([173,174] ([174,175] name[175,176] ([176,177] )[177,178] ||[179,181] true[182,186] )[186,187] &&[188,190] name[191,192] ([192,193] )[193,194] )[194,195] ;[195,196] name[197,204] .[204,205] name[205,208] ([208,209] ([209,210] name[210,211] ([211,212] )[212,213] &&[214,216] false[217,222] )[222,223] ||[224,226] name[227,228] ([228,229] )[229,230] )[230,231] ;[231,232] name[233,240] .[240,241] name[241,244] ([244,245] ([245,246] name[246,247] ([247,248] )[248,249] ||[250,252] false[253,258] )[258,259] &&[260,262] name[263,264] ([264,265] )[265,266] )[266,267] ;[267,268] name[269,276] .[276,277] name[277,280] ([280,281] name[281,282] ([282,283] )[283,284] ,[284,285] typeof[286,292] name[293,294] ([294,295] )[295,296] ,[296,297] [[298,299] name[299,300] ([300,301] )[301,302] ][302,303] ,[303,304] name[305,306] ([306,307] )[307,308] .[308,309] name[309,315] )[315,316] ;[316,317] comment[318,388|320,388|318,320]// function[389,397] name[398,402] ([402,403] )[403,404] {[405,406] return[408,414] string[415,421|416,420]="held" ;[421,422] }[423,424] var[425,428] name[429,430] =[431,432] name[433,437] ;[437,438] name[439,446] .[446,447] name[447,450] ([450,451] name[451,455] ([455,456] )[456,457] ,[457,458] name[459,463] ([463,464] )[464,465] ,[465,466] name[467,468] ([468,469] )[469,470] )[470,471] ;[471,472] function[473,481] name[482,489] ([489,490] )[490,491] {[492,493] return[495,501] string[502,505|503,504]="w" ;[505,506] }[507,508] name[509,516] .[516,517] name[517,520] ([520,521] name[521,528] ([528,529] )[529,530] ,[530,531] name[532,539] ([539,540] )[540,541] )[541,542] ;[542,543] name[544,551] =[552,553] num[554,555] ;[555,556] function[557,565] name[566,570] ([570,571] )[571,572] {[573,574] return[576,582] string[583,598|584,597]="a long string" ;[598,599] }[600,601] name[602,609] .[609,610] name[610,613] ([613,614] name[614,618] ([618,619] )[619,620] ,[620,621] name[622,626] ([626,627] )[627,628] ,[628,629] name[630,634] ([634,635] )[635,636] ,[636,637] name[638,642] ([642,643] )[643,644] )[644,645] ;[645,646] end=647
```

## parses: tree

```
Program[0,647] sourceType="module"
  body[0]: FunctionDeclaration[79,94]
    id: Identifier[88,89] name="x"
    body: BlockStatement[92,94]
  body[1]: FunctionDeclaration[95,126]
    id: Identifier[104,105] name="y"
    body: BlockStatement[108,126]
      body: ReturnStatement[111,124]
        argument: Literal[118,123] value="foo" raw="\"foo\""
  body[2]: ExpressionStatement[127,161]
    expression: CallExpression[127,160]
      callee: MemberExpression[127,138]
        object: Identifier[127,134] name="console"
        property: Identifier[135,138] name="log"
      arguments: LogicalExpression[139,159] operator="||"
        left: LogicalExpression[140,151] operator="||"
          left: CallExpression[140,143]
            callee: Identifier[140,141] name="x"
          right: Literal[147,151] value=true raw="true"
        right: CallExpression[156,159]
          callee: Identifier[156,157] name="y"
  body[3]: ExpressionStatement[162,196]
    expression: CallExpression[162,195]
      callee: MemberExpression[162,173]
        object: Identifier[162,169] name="console"
        property: Identifier[170,173] name="log"
      arguments: LogicalExpression[174,194] operator="&&"
        left: LogicalExpression[175,186] operator="||"
          left: CallExpression[175,178]
            callee: Identifier[175,176] name="y"
          right: Literal[182,186] value=true raw="true"
        right: CallExpression[191,194]
          callee: Identifier[191,192] name="x"
  body[4]: ExpressionStatement[197,232]
    expression: CallExpression[197,231]
      callee: MemberExpression[197,208]
        object: Identifier[197,204] name="console"
        property: Identifier[205,208] name="log"
      arguments: LogicalExpression[209,230] operator="||"
        left: LogicalExpression[210,222] operator="&&"
          left: CallExpression[210,213]
            callee: Identifier[210,211] name="x"
          right: Literal[217,222] value=false raw="false"
        right: CallExpression[227,230]
          callee: Identifier[227,228] name="y"
  body[5]: ExpressionStatement[233,268]
    expression: CallExpression[233,267]
      callee: MemberExpression[233,244]
        object: Identifier[233,240] name="console"
        property: Identifier[241,244] name="log"
      arguments: LogicalExpression[245,266] operator="&&"
        left: LogicalExpression[246,258] operator="||"
          left: CallExpression[246,249]
            callee: Identifier[246,247] name="x"
          right: Literal[253,258] value=false raw="false"
        right: CallExpression[263,266]
          callee: Identifier[263,264] name="y"
  body[6]: ExpressionStatement[269,317]
    expression: CallExpression[269,316]
      callee: MemberExpression[269,280]
        object: Identifier[269,276] name="console"
        property: Identifier[277,280] name="log"
      arguments[0]: CallExpression[281,284]
        callee: Identifier[281,282] name="x"
      arguments[1]: UnaryExpression[286,296] prefix operator="typeof"
        argument: CallExpression[293,296]
          callee: Identifier[293,294] name="x"
      arguments[2]: ArrayExpression[298,303]
        elements: CallExpression[299,302]
          callee: Identifier[299,300] name="y"
      arguments[3]: MemberExpression[305,315]
        object: CallExpression[305,308]
          callee: Identifier[305,306] name="y"
        property: Identifier[309,315] name="length"
  body[7]: FunctionDeclaration[389,424]
    id: Identifier[398,402] name="held"
    body: BlockStatement[405,424]
      body: ReturnStatement[408,422]
        argument: Literal[415,421] value="held" raw="\"held\""
  body[8]: VariableDeclaration[425,438] kind="var"
    declarations: VariableDeclarator[429,437]
      id: Identifier[429,430] name="h"
      init: Identifier[433,437] name="held"
  body[9]: ExpressionStatement[439,472]
    expression: CallExpression[439,471]
      callee: MemberExpression[439,450]
        object: Identifier[439,446] name="console"
        property: Identifier[447,450] name="log"
      arguments[0]: CallExpression[451,457]
        callee: Identifier[451,455] name="held"
      arguments[1]: CallExpression[459,465]
        callee: Identifier[459,463] name="held"
      arguments[2]: CallExpression[467,470]
        callee: Identifier[467,468] name="h"
  body[10]: FunctionDeclaration[473,508]
    id: Identifier[482,489] name="written"
    body: BlockStatement[492,508]
      body: ReturnStatement[495,506]
        argument: Literal[502,505] value="w" raw="\"w\""
  body[11]: ExpressionStatement[509,543]
    expression: CallExpression[509,542]
      callee: MemberExpression[509,520]
        object: Identifier[509,516] name="console"
        property: Identifier[517,520] name="log"
      arguments[0]: CallExpression[521,530]
        callee: Identifier[521,528] name="written"
      arguments[1]: CallExpression[532,541]
        callee: Identifier[532,539] name="written"
  body[12]: ExpressionStatement[544,556]
    expression: AssignmentExpression[544,555] operator="="
      left: Identifier[544,551] name="written"
      right: Literal[554,555] value=1 raw="1"
  body[13]: FunctionDeclaration[557,601]
    id: Identifier[566,570] name="long"
    body: BlockStatement[573,601]
      body: ReturnStatement[576,599]
        argument: Literal[583,598] value="a long string" raw="\"a long string\""
  body[14]: ExpressionStatement[602,646]
    expression: CallExpression[602,645]
      callee: MemberExpression[602,613]
        object: Identifier[602,609] name="console"
        property: Identifier[610,613] name="log"
      arguments[0]: CallExpression[614,620]
        callee: Identifier[614,618] name="long"
      arguments[1]: CallExpression[622,628]
        callee: Identifier[622,626] name="long"
      arguments[2]: CallExpression[630,636]
        callee: Identifier[630,634] name="long"
      arguments[3]: CallExpression[638,644]
        callee: Identifier[638,642] name="long"
```

## prints {"mode":"beautify"}: code

```
function x() {}
function y() {
  return "foo";
}
console.log(x() || true || y());
console.log((y() || true) && x());
console.log(x() && false || y());
console.log((x() || false) && y());
console.log(x(), typeof x(), [y()], y().length);
function held() {
  return "held";
}
var h = held;
console.log(held(), held(), h());
function written() {
  return "w";
}
console.log(written(), written());
written = 1;
function long() {
  return "a long string";
}
console.log(long(), long(), long(), long());
```

## prints {"mode":"minify"}: code

```
function x(){}function y(){return"foo"}console.log(x()||true||y());console.log((y()||true)&&x());console.log(x()&&false||y());console.log((x()||false)&&y());console.log(x(),typeof x(),[y()],y().length);function held(){return"held"}var h=held;console.log(held(),held(),h());function written(){return"w"}console.log(written(),written());written=1;function long(){return"a long string"}console.log(long(),long(),long(),long());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(!0),console.log(void 0),console.log("foo"),console.log(!1),console.log(void 0,"undefined",["foo"],3);function held(){return"held"}console.log("held","held",held());function written(){return"w"}console.log(written(),written()),written=1,console.log("a long string","a long string","a long string","a long string");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function x(){}function y(){return"foo"}console.log(x()||!0),console.log((y(),x())),console.log((x(),y())),console.log(!!x()&&y()),console.log(x(),typeof x(),[y()],y().length);function held(){return"held"}var h=held;console.log(held(),held(),h());function written(){return"w"}console.log(written(),written()),written=1;function long(){return"a long string"}console.log(long(),long(),long(),long());
```

## prints {"mode":"copy"}: code

```
// A function only called prints its value at each call, its declaration gone.
function x() {}
function y() {
	return "foo";
}
console.log((x() || true) || y());
console.log((y() || true) && x());
console.log((x() && false) || y());
console.log((x() || false) && y());
console.log(x(), typeof x(), [y()], y().length);
// A read but a call, a write, or a value too long keeps the function.
function held() {
	return "held";
}
var h = held;
console.log(held(), held(), h());
function written() {
	return "w";
}
console.log(written(), written());
written = 1;
function long() {
	return "a long string";
}
console.log(long(), long(), long(), long());

```
