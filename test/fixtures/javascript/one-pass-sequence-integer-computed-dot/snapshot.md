## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] )[17,18] {[19,20] var[22,25] name[26,31] =[32,33] ([34,35] num[35,36] ,[36,37] num[38,40] )[40,41] ;[41,42] return[44,50] name[51,56] [[56,57] string[57,74|58,73]="missingProperty" ][74,75] ;[75,76] }[77,78] name[79,86] .[86,87] name[87,90] ([90,91] name[91,98] ([98,99] )[99,100] )[100,101] ;[101,102] function[103,111] name[112,118] ([118,119] )[119,120] {[121,122] var[124,127] name[128,133] =[134,135] ([136,137] num[137,138] ,[138,139] num[140,142] )[142,143] ;[143,144] return[146,152] name[153,158] [[158,159] string[159,168|160,167]="toFixed" ][168,169] ([169,170] num[170,171] )[171,172] ;[172,173] }[174,175] name[176,183] .[183,184] name[184,187] ([187,188] name[188,194] ([194,195] )[195,196] )[196,197] ;[197,198] function[199,207] name[208,214] ([214,215] )[215,216] {[217,218] var[220,223] name[224,229] =[230,231] ([232,233] num[233,234] ,[234,235] num[236,238] )[238,239] ;[239,240] return[242,248] name[249,254] .[254,255] name[255,263] ([263,264] num[264,265] )[265,266] ;[266,267] }[268,269] name[270,277] .[277,278] name[278,281] ([281,282] name[282,288] ([288,289] )[289,290] )[290,291] ;[291,292] function[293,301] name[302,309] ([309,310] )[310,311] {[312,313] var[315,318] name[319,324] =[325,326] ([327,328] num[328,329] ,[329,330] num[331,333] )[333,334] ;[334,335] return[337,343] name[344,349] [[349,350] num[350,351] ][351,352] +/-[353,354] name[355,360] [[360,361] string[361,366|362,365]="a b" ][366,367] ;[367,368] }[369,370] name[371,378] .[378,379] name[379,382] ([382,383] name[383,390] ([390,391] )[391,392] )[392,393] ;[393,394] function[395,403] name[404,409] ([409,410] )[410,411] {[412,413] var[415,418] name[419,424] =[425,426] ([427,428] num[428,429] ,[429,430] num[431,432] )[432,433] ;[433,434] return[436,442] name[443,448] [[448,449] string[449,458|450,457]="toFixed" ][458,459] ([459,460] num[460,461] )[461,462] ;[462,463] }[464,465] name[466,473] .[473,474] name[474,477] ([477,478] name[478,483] ([483,484] )[484,485] )[485,486] ;[486,487] function[488,496] name[497,501] ([501,502] )[502,503] {[504,505] var[507,510] name[511,516] =[517,518] ([519,520] num[520,521] ,[521,522] string[523,526|524,525]="s" )[526,527] ;[527,528] return[530,536] name[537,542] [[542,543] string[543,551|544,550]="length" ][551,552] ;[552,553] }[554,555] name[556,563] .[563,564] name[564,567] ([567,568] name[568,572] ([572,573] )[573,574] )[574,575] ;[575,576] end=577
```

## parses: tree

```
Program[0,577] sourceType="module"
  body[0]: FunctionDeclaration[0,78]
    id: Identifier[9,16] name="missing"
    body: BlockStatement[19,78]
      body[0]: VariableDeclaration[22,42] kind="var"
        declarations: VariableDeclarator[26,41]
          id: Identifier[26,31] name="value"
          init: SequenceExpression[35,40]
            expressions[0]: Literal[35,36] value=0 raw="0"
            expressions[1]: Literal[38,40] value=42 raw="42"
      body[1]: ReturnStatement[44,76]
        argument: MemberExpression[51,75] computed
          object: Identifier[51,56] name="value"
          property: Literal[57,74] value="missingProperty" raw="\"missingProperty\""
  body[1]: ExpressionStatement[79,102]
    expression: CallExpression[79,101]
      callee: MemberExpression[79,90]
        object: Identifier[79,86] name="console"
        property: Identifier[87,90] name="log"
      arguments: CallExpression[91,100]
        callee: Identifier[91,98] name="missing"
  body[2]: FunctionDeclaration[103,175]
    id: Identifier[112,118] name="called"
    body: BlockStatement[121,175]
      body[0]: VariableDeclaration[124,144] kind="var"
        declarations: VariableDeclarator[128,143]
          id: Identifier[128,133] name="value"
          init: SequenceExpression[137,142]
            expressions[0]: Literal[137,138] value=0 raw="0"
            expressions[1]: Literal[140,142] value=42 raw="42"
      body[1]: ReturnStatement[146,173]
        argument: CallExpression[153,172]
          callee: MemberExpression[153,169] computed
            object: Identifier[153,158] name="value"
            property: Literal[159,168] value="toFixed" raw="\"toFixed\""
          arguments: Literal[170,171] value=1 raw="1"
  body[3]: ExpressionStatement[176,198]
    expression: CallExpression[176,197]
      callee: MemberExpression[176,187]
        object: Identifier[176,183] name="console"
        property: Identifier[184,187] name="log"
      arguments: CallExpression[188,196]
        callee: Identifier[188,194] name="called"
  body[4]: FunctionDeclaration[199,269]
    id: Identifier[208,214] name="dotted"
    body: BlockStatement[217,269]
      body[0]: VariableDeclaration[220,240] kind="var"
        declarations: VariableDeclarator[224,239]
          id: Identifier[224,229] name="value"
          init: SequenceExpression[233,238]
            expressions[0]: Literal[233,234] value=0 raw="0"
            expressions[1]: Literal[236,238] value=42 raw="42"
      body[1]: ReturnStatement[242,267]
        argument: CallExpression[249,266]
          callee: MemberExpression[249,263]
            object: Identifier[249,254] name="value"
            property: Identifier[255,263] name="toString"
          arguments: Literal[264,265] value=2 raw="2"
  body[5]: ExpressionStatement[270,292]
    expression: CallExpression[270,291]
      callee: MemberExpression[270,281]
        object: Identifier[270,277] name="console"
        property: Identifier[278,281] name="log"
      arguments: CallExpression[282,290]
        callee: Identifier[282,288] name="dotted"
  body[6]: FunctionDeclaration[293,370]
    id: Identifier[302,309] name="indexed"
    body: BlockStatement[312,370]
      body[0]: VariableDeclaration[315,335] kind="var"
        declarations: VariableDeclarator[319,334]
          id: Identifier[319,324] name="value"
          init: SequenceExpression[328,333]
            expressions[0]: Literal[328,329] value=0 raw="0"
            expressions[1]: Literal[331,333] value=42 raw="42"
      body[1]: ReturnStatement[337,368]
        argument: BinaryExpression[344,367] operator="+"
          left: MemberExpression[344,352] computed
            object: Identifier[344,349] name="value"
            property: Literal[350,351] value=0 raw="0"
          right: MemberExpression[355,367] computed
            object: Identifier[355,360] name="value"
            property: Literal[361,366] value="a b" raw="\"a b\""
  body[7]: ExpressionStatement[371,394]
    expression: CallExpression[371,393]
      callee: MemberExpression[371,382]
        object: Identifier[371,378] name="console"
        property: Identifier[379,382] name="log"
      arguments: CallExpression[383,392]
        callee: Identifier[383,390] name="indexed"
  body[8]: FunctionDeclaration[395,465]
    id: Identifier[404,409] name="seven"
    body: BlockStatement[412,465]
      body[0]: VariableDeclaration[415,434] kind="var"
        declarations: VariableDeclarator[419,433]
          id: Identifier[419,424] name="value"
          init: SequenceExpression[428,432]
            expressions[0]: Literal[428,429] value=0 raw="0"
            expressions[1]: Literal[431,432] value=7 raw="7"
      body[1]: ReturnStatement[436,463]
        argument: CallExpression[443,462]
          callee: MemberExpression[443,459] computed
            object: Identifier[443,448] name="value"
            property: Literal[449,458] value="toFixed" raw="\"toFixed\""
          arguments: Literal[460,461] value=2 raw="2"
  body[9]: ExpressionStatement[466,487]
    expression: CallExpression[466,486]
      callee: MemberExpression[466,477]
        object: Identifier[466,473] name="console"
        property: Identifier[474,477] name="log"
      arguments: CallExpression[478,485]
        callee: Identifier[478,483] name="seven"
  body[10]: FunctionDeclaration[488,555]
    id: Identifier[497,501] name="text"
    body: BlockStatement[504,555]
      body[0]: VariableDeclaration[507,528] kind="var"
        declarations: VariableDeclarator[511,527]
          id: Identifier[511,516] name="value"
          init: SequenceExpression[520,526]
            expressions[0]: Literal[520,521] value=0 raw="0"
            expressions[1]: Literal[523,526] value="s" raw="\"s\""
      body[1]: ReturnStatement[530,553]
        argument: MemberExpression[537,552] computed
          object: Identifier[537,542] name="value"
          property: Literal[543,551] value="length" raw="\"length\""
  body[11]: ExpressionStatement[556,576]
    expression: CallExpression[556,575]
      callee: MemberExpression[556,567]
        object: Identifier[556,563] name="console"
        property: Identifier[564,567] name="log"
      arguments: CallExpression[568,574]
        callee: Identifier[568,572] name="text"
```

## prints {"mode":"beautify"}: code

```
function missing() {
  var value = (0, 42);
  return value["missingProperty"];
}
console.log(missing());
function called() {
  var value = (0, 42);
  return value["toFixed"](1);
}
console.log(called());
function dotted() {
  var value = (0, 42);
  return value.toString(2);
}
console.log(dotted());
function indexed() {
  var value = (0, 42);
  return value[0] + value["a b"];
}
console.log(indexed());
function seven() {
  var value = (0, 7);
  return value["toFixed"](2);
}
console.log(seven());
function text() {
  var value = (0, "s");
  return value["length"];
}
console.log(text());
```

## prints {"mode":"minify"}: code

```
function missing(){var value=(0,42);return value["missingProperty"]}console.log(missing());function called(){var value=(0,42);return value["toFixed"](1)}console.log(called());function dotted(){var value=(0,42);return value.toString(2)}console.log(dotted());function indexed(){var value=(0,42);return value[0]+value["a b"]}console.log(indexed());function seven(){var value=(0,7);return value["toFixed"](2)}console.log(seven());function text(){var value=(0,"s");return value["length"]}console.log(text());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(42..missingProperty),console.log("42.0"),console.log("101010"),console.log(42[0]+42["a b"]),console.log("7.00"),console.log(1);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function missing(){return 42..missingProperty}console.log(missing());function called(){return"42.0"}console.log(called());function dotted(){return"101010"}console.log(dotted());function indexed(){return 42[0]+42["a b"]}console.log(indexed());function seven(){return"7.00"}console.log(seven());function text(){return 1}console.log(text());
```

## prints {"mode":"copy"}: code

```
function missing() {
	var value = (0, 42);
	return value["missingProperty"];
}
console.log(missing());
function called() {
	var value = (0, 42);
	return value["toFixed"](1);
}
console.log(called());
function dotted() {
	var value = (0, 42);
	return value.toString(2);
}
console.log(dotted());
function indexed() {
	var value = (0, 42);
	return value[0] + value["a b"];
}
console.log(indexed());
function seven() {
	var value = (0, 7);
	return value["toFixed"](2);
}
console.log(seven());
function text() {
	var value = (0, "s");
	return value["length"];
}
console.log(text());

```
