## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] )[17,18] {[19,20] return[22,28] !/~[29,30] ([30,31] typeof[31,37] name[38,57] </>/<=/>=[58,59] string[60,63|61,62]="u" )[63,64] ;[64,65] }[66,67] function[68,76] name[77,84] ([84,85] )[85,86] {[87,88] return[90,96] !/~[97,98] ([98,99] typeof[99,105] name[106,125] </>/<=/>=[126,127] string[128,131|129,130]="u" )[131,132] ;[132,133] }[134,135] function[136,144] name[145,152] ([152,153] )[153,154] {[155,156] return[158,164] !/~[165,166] ([166,167] typeof[167,173] name[174,193] ==/!=/===/!==[194,197] string[198,209|199,208]="undefined" )[209,210] ;[210,211] }[212,213] function[214,222] name[223,229] ([229,230] name[230,233] )[233,234] {[235,236] if[238,240] ([241,242] !/~[242,243] ([243,244] typeof[244,250] name[251,258] </>/<=/>=[259,260] string[261,264|262,263]="u" )[264,265] )[265,266] name[267,270] .[270,271] name[271,275] ([275,276] string[276,288|277,287]="no console" )[288,289] ;[289,290] return[292,298] name[299,302] ;[302,303] }[304,305] function[306,314] name[315,320] ([320,321] )[321,322] {[323,324] return[326,332] num[333,334] +/-[335,336] !/~[337,338] ([338,339] typeof[339,345] name[346,365] </>/<=/>=[366,367] string[368,371|369,370]="u" )[371,372] ;[372,373] }[374,375] name[376,383] .[383,384] name[384,387] ([387,388] name[388,395] ([395,396] )[396,397] ,[397,398] name[399,406] ([406,407] )[407,408] ,[408,409] name[410,417] ([417,418] )[418,419] ,[419,420] name[421,427] ([427,428] [[428,429] ][429,430] )[430,431] ,[431,432] name[433,438] ([438,439] )[439,440] )[440,441] ;[441,442] end=443
```

## parses: tree

```
Program[0,443] sourceType="module"
  body[0]: FunctionDeclaration[0,67]
    id: Identifier[9,16] name="missing"
    body: BlockStatement[19,67]
      body: ReturnStatement[22,65]
        argument: UnaryExpression[29,64] prefix operator="!"
          argument: BinaryExpression[31,63] operator="<"
            left: UnaryExpression[31,57] prefix operator="typeof"
              argument: Identifier[38,57] name="notDeclaredAnywhere"
            right: Literal[60,63] value="u" raw="\"u\""
  body[1]: FunctionDeclaration[68,135]
    id: Identifier[77,84] name="present"
    body: BlockStatement[87,135]
      body: ReturnStatement[90,133]
        argument: UnaryExpression[97,132] prefix operator="!"
          argument: BinaryExpression[99,131] operator=">"
            left: UnaryExpression[99,125] prefix operator="typeof"
              argument: Identifier[106,125] name="notDeclaredAnywhere"
            right: Literal[128,131] value="u" raw="\"u\""
  body[2]: FunctionDeclaration[136,213]
    id: Identifier[145,152] name="spelled"
    body: BlockStatement[155,213]
      body: ReturnStatement[158,211]
        argument: UnaryExpression[165,210] prefix operator="!"
          argument: BinaryExpression[167,209] operator="!=="
            left: UnaryExpression[167,193] prefix operator="typeof"
              argument: Identifier[174,193] name="notDeclaredAnywhere"
            right: Literal[198,209] value="undefined" raw="\"undefined\""
  body[3]: FunctionDeclaration[214,305]
    id: Identifier[223,229] name="tested"
    params: Identifier[230,233] name="log"
    body: BlockStatement[235,305]
      body[0]: IfStatement[238,290]
        test: UnaryExpression[242,265] prefix operator="!"
          argument: BinaryExpression[244,264] operator="<"
            left: UnaryExpression[244,258] prefix operator="typeof"
              argument: Identifier[251,258] name="console"
            right: Literal[261,264] value="u" raw="\"u\""
        consequent: ExpressionStatement[267,290]
          expression: CallExpression[267,289]
            callee: MemberExpression[267,275]
              object: Identifier[267,270] name="log"
              property: Identifier[271,275] name="push"
            arguments: Literal[276,288] value="no console" raw="\"no console\""
      body[1]: ReturnStatement[292,303]
        argument: Identifier[299,302] name="log"
  body[4]: FunctionDeclaration[306,375]
    id: Identifier[315,320] name="added"
    body: BlockStatement[323,375]
      body: ReturnStatement[326,373]
        argument: BinaryExpression[333,372] operator="+"
          left: Literal[333,334] value=1 raw="1"
          right: UnaryExpression[337,372] prefix operator="!"
            argument: BinaryExpression[339,371] operator="<"
              left: UnaryExpression[339,365] prefix operator="typeof"
                argument: Identifier[346,365] name="notDeclaredAnywhere"
              right: Literal[368,371] value="u" raw="\"u\""
  body[5]: ExpressionStatement[376,442]
    expression: CallExpression[376,441]
      callee: MemberExpression[376,387]
        object: Identifier[376,383] name="console"
        property: Identifier[384,387] name="log"
      arguments[0]: CallExpression[388,397]
        callee: Identifier[388,395] name="missing"
      arguments[1]: CallExpression[399,408]
        callee: Identifier[399,406] name="present"
      arguments[2]: CallExpression[410,419]
        callee: Identifier[410,417] name="spelled"
      arguments[3]: CallExpression[421,431]
        callee: Identifier[421,427] name="tested"
        arguments: ArrayExpression[428,430]
      arguments[4]: CallExpression[433,440]
        callee: Identifier[433,438] name="added"
```

## prints {"mode":"beautify"}: code

```
function missing() {
  return !(typeof notDeclaredAnywhere < "u");
}
function present() {
  return !(typeof notDeclaredAnywhere > "u");
}
function spelled() {
  return !(typeof notDeclaredAnywhere !== "undefined");
}
function tested(log) {
  if (!(typeof console < "u")) log.push("no console");
  return log;
}
function added() {
  return 1 + !(typeof notDeclaredAnywhere < "u");
}
console.log(missing(), present(), spelled(), tested([]), added());
```

## prints {"mode":"minify"}: code

```
function missing(){return!(typeof notDeclaredAnywhere<"u")}function present(){return!(typeof notDeclaredAnywhere>"u")}function spelled(){return!(typeof notDeclaredAnywhere!=="undefined")}function tested(log){if(!(typeof console<"u"))log.push("no console");return log}function added(){return 1+!(typeof notDeclaredAnywhere<"u")}console.log(missing(),present(),spelled(),tested([]),added());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function missing(){return typeof notDeclaredAnywhere>"u"}function present(){return typeof notDeclaredAnywhere<"u"}function spelled(){return typeof notDeclaredAnywhere>"u"}function tested(log){return typeof console>"u"&&log.push("no console"),log}function added(){return 1+!(typeof notDeclaredAnywhere<"u")}console.log(missing(),present(),spelled(),tested([]),added());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function missing(){return typeof notDeclaredAnywhere>"u"}function present(){return typeof notDeclaredAnywhere<"u"}function spelled(){return typeof notDeclaredAnywhere>"u"}function tested(e){return typeof console>"u"&&e.push("no console"),e}function added(){return 1+!(typeof notDeclaredAnywhere<"u")}console.log(missing(),present(),spelled(),tested([]),added());
```

## prints {"mode":"copy"}: code

```
function missing() {
	return !(typeof notDeclaredAnywhere < "u");
}
function present() {
	return !(typeof notDeclaredAnywhere > "u");
}
function spelled() {
	return !(typeof notDeclaredAnywhere !== "undefined");
}
function tested(log) {
	if (!(typeof console < "u")) log.push("no console");
	return log;
}
function added() {
	return 1 + !(typeof notDeclaredAnywhere < "u");
}
console.log(missing(), present(), spelled(), tested([]), added());

```
