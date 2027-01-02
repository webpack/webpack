## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,21] ,[21,22] name[23,28] ,[28,29] name[30,36] )[36,37] {[38,39] if[41,43] ([44,45] name[45,49] )[49,50] return[51,57] true[58,62] ;[62,63] if[65,67] ([68,69] name[69,74] )[74,75] name[76,83] .[83,84] name[84,87] ([87,88] string[88,95|89,94]="first" )[95,96] ;[96,97] if[99,101] ([102,103] name[103,109] )[109,110] name[111,118] .[118,119] name[119,122] ([122,123] string[123,131|124,130]="second" )[131,132] ;[132,133] return[135,141] true[142,146] ;[146,147] }[148,149] name[150,157] .[157,158] name[158,161] ([161,162] name[162,169] ([169,170] true[170,174] ,[174,175] true[176,180] ,[180,181] true[182,186] )[186,187] )[187,188] ;[188,189] name[190,197] .[197,198] name[198,201] ([201,202] name[202,209] ([209,210] false[210,215] ,[215,216] true[217,221] ,[221,222] true[223,227] )[227,228] )[228,229] ;[229,230] end=231
```

## parses: tree

```
Program[0,231] sourceType="module"
  body[0]: FunctionDeclaration[0,149]
    id: Identifier[9,16] name="guarded"
    params[0]: Identifier[17,21] name="stop"
    params[1]: Identifier[23,28] name="first"
    params[2]: Identifier[30,36] name="second"
    body: BlockStatement[38,149]
      body[0]: IfStatement[41,63]
        test: Identifier[45,49] name="stop"
        consequent: ReturnStatement[51,63]
          argument: Literal[58,62] value=true raw="true"
      body[1]: IfStatement[65,97]
        test: Identifier[69,74] name="first"
        consequent: ExpressionStatement[76,97]
          expression: CallExpression[76,96]
            callee: MemberExpression[76,87]
              object: Identifier[76,83] name="console"
              property: Identifier[84,87] name="log"
            arguments: Literal[88,95] value="first" raw="\"first\""
      body[2]: IfStatement[99,133]
        test: Identifier[103,109] name="second"
        consequent: ExpressionStatement[111,133]
          expression: CallExpression[111,132]
            callee: MemberExpression[111,122]
              object: Identifier[111,118] name="console"
              property: Identifier[119,122] name="log"
            arguments: Literal[123,131] value="second" raw="\"second\""
      body[3]: ReturnStatement[135,147]
        argument: Literal[142,146] value=true raw="true"
  body[1]: ExpressionStatement[150,189]
    expression: CallExpression[150,188]
      callee: MemberExpression[150,161]
        object: Identifier[150,157] name="console"
        property: Identifier[158,161] name="log"
      arguments: CallExpression[162,187]
        callee: Identifier[162,169] name="guarded"
        arguments[0]: Literal[170,174] value=true raw="true"
        arguments[1]: Literal[176,180] value=true raw="true"
        arguments[2]: Literal[182,186] value=true raw="true"
  body[2]: ExpressionStatement[190,230]
    expression: CallExpression[190,229]
      callee: MemberExpression[190,201]
        object: Identifier[190,197] name="console"
        property: Identifier[198,201] name="log"
      arguments: CallExpression[202,228]
        callee: Identifier[202,209] name="guarded"
        arguments[0]: Literal[210,215] value=false raw="false"
        arguments[1]: Literal[217,221] value=true raw="true"
        arguments[2]: Literal[223,227] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
function guarded(stop, first, second) {
  if (stop) return true;
  if (first) console.log("first");
  if (second) console.log("second");
  return true;
}
console.log(guarded(true, true, true));
console.log(guarded(false, true, true));
```

## prints {"mode":"minify"}: code

```
function guarded(stop,first,second){if(stop)return true;if(first)console.log("first");if(second)console.log("second");return true}console.log(guarded(true,true,true));console.log(guarded(false,true,true));
```

## prints {"mode":"minify","compress":true,"mangle":false}: code

```
function guarded(stop,first,second){return stop||(first&&console.log("first"),second&&console.log("second")),!0}console.log(guarded(!0,!0,!0)),console.log(guarded(!1,!0,!0));
```

## prints {"mode":"copy"}: code

```
function guarded(stop, first, second) {
	if (stop) return true;
	if (first) console.log("first");
	if (second) console.log("second");
	return true;
}
console.log(guarded(true, true, true));
console.log(guarded(false, true, true));

```
