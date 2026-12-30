## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,26] )[26,27] {[28,29] name[31,34] .[34,35] name[35,39] ([39,40] name[40,41] )[41,42] ;[42,43] return[45,51] name[52,53] ;[53,54] }[55,56] switch[57,63] ([64,65] name[65,66] ([66,67] num[67,68] )[68,69] )[69,70] {[71,72] case[74,78] num[79,80] :[80,81] name[84,87] .[87,88] name[88,92] ([92,93] string[93,98|94,97]="one" )[98,99] ;[99,100] }[101,102] name[103,106] .[106,107] name[107,111] ([111,112] string[112,121|113,120]="between" )[121,122] ;[122,123] switch[124,130] ([131,132] num[132,133] )[133,134] {[135,136] case[138,142] name[143,144] ([144,145] num[145,146] )[146,147] ||[148,150] num[151,152] :[152,153] name[156,159] .[159,160] name[160,164] ([164,165] string[165,169|166,168]="or" )[169,170] ;[170,171] }[172,173] switch[174,180] ([181,182] name[182,183] ([183,184] num[184,185] )[185,186] )[186,187] {[188,189] case[191,195] num[196,197] :[197,198] name[201,204] .[204,205] name[205,209] ([209,210] string[210,217|211,216]="three" )[217,218] ;[218,219] break[222,227] ;[227,228] }[229,230] name[231,238] .[238,239] name[239,242] ([242,243] name[243,246] .[246,247] name[247,251] ([251,252] )[252,253] )[253,254] ;[254,255] end=256
```

## parses: tree

```
Program[0,256] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,56]
    id: Identifier[23,24] name="t"
    params: Identifier[25,26] name="v"
    body: BlockStatement[28,56]
      body[0]: ExpressionStatement[31,43]
        expression: CallExpression[31,42]
          callee: MemberExpression[31,39]
            object: Identifier[31,34] name="log"
            property: Identifier[35,39] name="push"
          arguments: Identifier[40,41] name="v"
      body[1]: ReturnStatement[45,54]
        argument: Identifier[52,53] name="v"
  body[2]: SwitchStatement[57,102]
    discriminant: CallExpression[65,69]
      callee: Identifier[65,66] name="t"
      arguments: Literal[67,68] value=1 raw="1"
    cases: SwitchCase[74,100]
      test: Literal[79,80] value=1 raw="1"
      consequent: ExpressionStatement[84,100]
        expression: CallExpression[84,99]
          callee: MemberExpression[84,92]
            object: Identifier[84,87] name="log"
            property: Identifier[88,92] name="push"
          arguments: Literal[93,98] value="one" raw="\"one\""
  body[3]: ExpressionStatement[103,123]
    expression: CallExpression[103,122]
      callee: MemberExpression[103,111]
        object: Identifier[103,106] name="log"
        property: Identifier[107,111] name="push"
      arguments: Literal[112,121] value="between" raw="\"between\""
  body[4]: SwitchStatement[124,173]
    discriminant: Literal[132,133] value=2 raw="2"
    cases: SwitchCase[138,171]
      test: LogicalExpression[143,152] operator="||"
        left: CallExpression[143,147]
          callee: Identifier[143,144] name="t"
          arguments: Literal[145,146] value=6 raw="6"
        right: Literal[151,152] value=2 raw="2"
      consequent: ExpressionStatement[156,171]
        expression: CallExpression[156,170]
          callee: MemberExpression[156,164]
            object: Identifier[156,159] name="log"
            property: Identifier[160,164] name="push"
          arguments: Literal[165,169] value="or" raw="\"or\""
  body[5]: SwitchStatement[174,230]
    discriminant: CallExpression[182,186]
      callee: Identifier[182,183] name="t"
      arguments: Literal[184,185] value=3 raw="3"
    cases: SwitchCase[191,228]
      test: Literal[196,197] value=3 raw="3"
      consequent[0]: ExpressionStatement[201,219]
        expression: CallExpression[201,218]
          callee: MemberExpression[201,209]
            object: Identifier[201,204] name="log"
            property: Identifier[205,209] name="push"
          arguments: Literal[210,217] value="three" raw="\"three\""
      consequent[1]: BreakStatement[222,228]
  body[6]: ExpressionStatement[231,255]
    expression: CallExpression[231,254]
      callee: MemberExpression[231,242]
        object: Identifier[231,238] name="console"
        property: Identifier[239,242] name="log"
      arguments: CallExpression[243,253]
        callee: MemberExpression[243,251]
          object: Identifier[243,246] name="log"
          property: Identifier[247,251] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function t(v) {
  log.push(v);
  return v;
}
switch (t(1)) {
  case 1:
    log.push("one");
}
log.push("between");
switch (2) {
  case t(6) || 2:
    log.push("or");
}
switch (t(3)) {
  case 3:
    log.push("three");
    break;
}
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function t(v){log.push(v);return v}switch(t(1)){case 1:log.push("one")}log.push("between");switch(2){case t(6)||2:log.push("or")}switch(t(3)){case 3:log.push("three");break}console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function t(v){return log.push(v),v}t(1)===1&&log.push("one"),log.push("between"),(t(6)||2)===2&&log.push("or"),t(3)===3&&log.push("three"),console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function t(o){return log.push(o),o}t(1)===1&&log.push("one"),log.push("between"),(t(6)||2)===2&&log.push("or"),t(3)===3&&log.push("three"),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function t(v) {
	log.push(v);
	return v;
}
switch (t(1)) {
	case 1:
		log.push("one");
}
log.push("between");
switch (2) {
	case t(6) || 2:
		log.push("or");
}
switch (t(3)) {
	case 3:
		log.push("three");
		break;
}
console.log(log.join());

```
