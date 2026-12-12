## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] return[19,25] num[26,27] ;[27,28] }[29,30] name[31,38] .[38,39] name[39,42] ([42,43] ([43,44] name[44,52] ||[53,55] name[56,60] )[60,61] .[61,62] name[62,70] ([70,71] )[71,72] ,[72,73] ([74,75] num[75,76] ?[77,78] name[79,87] :[88,89] name[90,94] )[94,95] .[95,96] name[96,103] ([103,104] )[104,105] ,[105,106] ([107,108] name[108,112] ([112,113] )[113,114] ||[115,117] num[118,119] )[119,120] .[120,121] name[121,129] ([129,130] )[130,131] )[131,132] ;[132,133] end=134
```

## parses: tree

```
Program[0,134] sourceType="module"
  body[0]: FunctionDeclaration[0,30]
    id: Identifier[9,13] name="zero"
    body: BlockStatement[16,30]
      body: ReturnStatement[19,28]
        argument: Literal[26,27] value=0 raw="0"
  body[1]: ExpressionStatement[31,133]
    expression: CallExpression[31,132]
      callee: MemberExpression[31,42]
        object: Identifier[31,38] name="console"
        property: Identifier[39,42] name="log"
      arguments[0]: CallExpression[43,72]
        callee: MemberExpression[43,70]
          object: LogicalExpression[44,60] operator="||"
            left: Identifier[44,52] name="Infinity"
            right: Identifier[56,60] name="zero"
          property: Identifier[62,70] name="toString"
      arguments[1]: CallExpression[74,105]
        callee: MemberExpression[74,103]
          object: ConditionalExpression[75,94]
            test: Literal[75,76] value=1 raw="1"
            consequent: Identifier[79,87] name="Infinity"
            alternate: Identifier[90,94] name="zero"
          property: Identifier[96,103] name="toFixed"
      arguments[2]: CallExpression[107,131]
        callee: MemberExpression[107,129]
          object: LogicalExpression[108,119] operator="||"
            left: CallExpression[108,114]
              callee: Identifier[108,112] name="zero"
            right: Literal[118,119] value=3 raw="3"
          property: Identifier[121,129] name="toString"
```

## prints {"mode":"beautify"}: code

```
function zero() {
  return 0;
}
console.log(
  (Infinity || zero).toString(),
  (1 ? Infinity : zero).toFixed(),
  (zero() || 3).toString()
);
```

## prints {"mode":"minify"}: code

```
function zero(){return 0}console.log((Infinity||zero).toString(),(1?Infinity:zero).toFixed(),(zero()||3).toString());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function zero(){return 0}console.log("Infinity","Infinity",(zero()||3).toString());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function zero(){return 0}console.log("Infinity","Infinity",(zero()||3).toString());
```

## prints {"mode":"copy"}: code

```
function zero() {
	return 0;
}
console.log((Infinity || zero).toString(), (1 ? Infinity : zero).toFixed(), (zero() || 3).toString());

```
