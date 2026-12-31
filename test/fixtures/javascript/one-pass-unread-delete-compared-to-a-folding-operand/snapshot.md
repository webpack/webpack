## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] ([13,14] function[14,22] ([23,24] name[24,27] )[27,28] {[29,30] switch[32,38] ([39,40] name[40,43] )[43,44] {[45,46] case[49,53] delete[54,60] ([61,62] num[62,63] ,[63,64] string[65,73|66,72]="unused" )[73,74] </>/<=/>=[75,76] ([77,78] string[78,84|79,83]="text" &&[85,87] name[88,96] )[96,97] :[97,98] return[102,108] string[109,118|110,117]="matched" ;[118,119] }[121,122] return[124,130] string[131,139|132,138]="missed" ;[139,140] }[141,142] )[142,143] ([143,144] true[144,148] )[148,149] ;[149,150] name[151,158] .[158,159] name[159,162] ([162,163] name[163,169] )[169,170] ;[170,171] end=172
```

## parses: tree

```
Program[0,172] sourceType="module"
  body[0]: VariableDeclaration[0,150] kind="var"
    declarations: VariableDeclarator[4,149]
      id: Identifier[4,10] name="picked"
      init: CallExpression[13,149]
        callee: FunctionExpression[14,142]
          params: Identifier[24,27] name="key"
          body: BlockStatement[29,142]
            body[0]: SwitchStatement[32,122]
              discriminant: Identifier[40,43] name="key"
              cases: SwitchCase[49,119]
                test: BinaryExpression[54,97] operator="<"
                  left: UnaryExpression[54,74] prefix operator="delete"
                    argument: SequenceExpression[62,73]
                      expressions[0]: Literal[62,63] value=0 raw="0"
                      expressions[1]: Literal[65,73] value="unused" raw="\"unused\""
                  right: LogicalExpression[78,96] operator="&&"
                    left: Literal[78,84] value="text" raw="\"text\""
                    right: Identifier[88,96] name="Infinity"
                consequent: ReturnStatement[102,119]
                  argument: Literal[109,118] value="matched" raw="\"matched\""
            body[1]: ReturnStatement[124,140]
              argument: Literal[131,139] value="missed" raw="\"missed\""
        arguments: Literal[144,148] value=true raw="true"
  body[1]: ExpressionStatement[151,171]
    expression: CallExpression[151,170]
      callee: MemberExpression[151,162]
        object: Identifier[151,158] name="console"
        property: Identifier[159,162] name="log"
      arguments: Identifier[163,169] name="picked"
```

## prints {"mode":"beautify"}: code

```
var picked =
  function (key) {
    switch (key) {
      case delete (0, "unused") < ("text" && Infinity):
        return "matched";
    }
    return "missed";
  }(true);
console.log(picked);
```

## prints {"mode":"minify"}: code

```
var picked=function(key){switch(key){case delete(0,"unused")<("text"&&Infinity):return"matched"}return"missed"}(true);console.log(picked);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var picked="matched";console.log(picked);
```

## prints {"mode":"copy"}: code

```
var picked = (function (key) {
	switch (key) {
		case delete (0, "unused") < ("text" && Infinity):
			return "matched";
	}
	return "missed";
})(true);
console.log(picked);

```
