## tokenizes: tokens

```
const[0,5] name[6,7] =[7,8] name[8,9] =>[9,11] name[11,12] +/-[12,13] num[13,14] ;[14,15] name[15,25] .[25,26] name[26,32] =[32,33] [[33,34] name[34,35] ([35,36] num[36,37] )[37,38] ,[38,39] name[39,40] ([40,41] num[41,42] )[42,43] ][43,44] ;[44,45] name[46,53] .[53,54] name[54,57] ([57,58] name[58,62] .[62,63] name[63,72] ([72,73] name[73,83] .[83,84] name[84,90] ,[90,91] ([92,93] name[93,96] ,[96,97] name[98,103] )[103,104] =>[105,107] typeof[108,114] name[115,120] ==/!=/===/!==[121,124] string[125,133|126,132]="number" ?[134,135] name[136,142] .[142,143] name[143,145] ([145,146] name[146,151] ,[151,152] +/-[153,154] num[154,155] )[155,156] ?[157,158] string[159,163|160,162]="-0" :[164,165] name[166,172] ([172,173] name[173,178] )[178,179] :[180,181] name[182,187] )[187,188] )[188,189] ;[189,190] end=191
```

## parses: tree

```
Program[0,191] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,7] name="f"
      init: ArrowFunctionExpression[8,14] expression
        params: Identifier[8,9] name="x"
        body: BinaryExpression[11,14] operator="+"
          left: Identifier[11,12] name="x"
          right: Literal[13,14] value=1 raw="1"
  body[1]: ExpressionStatement[15,45]
    expression: AssignmentExpression[15,44] operator="="
      left: MemberExpression[15,32]
        object: Identifier[15,25] name="globalThis"
        property: Identifier[26,32] name="result"
      right: ArrayExpression[33,44]
        elements[0]: CallExpression[34,38]
          callee: Identifier[34,35] name="f"
          arguments: Literal[36,37] value=2 raw="2"
        elements[1]: CallExpression[39,43]
          callee: Identifier[39,40] name="f"
          arguments: Literal[41,42] value=2 raw="2"
  body[2]: ExpressionStatement[46,190]
    expression: CallExpression[46,189]
      callee: MemberExpression[46,57]
        object: Identifier[46,53] name="console"
        property: Identifier[54,57] name="log"
      arguments: CallExpression[58,188]
        callee: MemberExpression[58,72]
          object: Identifier[58,62] name="JSON"
          property: Identifier[63,72] name="stringify"
        arguments[0]: MemberExpression[73,90]
          object: Identifier[73,83] name="globalThis"
          property: Identifier[84,90] name="result"
        arguments[1]: ArrowFunctionExpression[92,187] expression
          params[0]: Identifier[93,96] name="key"
          params[1]: Identifier[98,103] name="value"
          body: ConditionalExpression[108,187]
            test: BinaryExpression[108,133] operator="==="
              left: UnaryExpression[108,120] prefix operator="typeof"
                argument: Identifier[115,120] name="value"
              right: Literal[125,133] value="number" raw="\"number\""
            consequent: ConditionalExpression[136,179]
              test: CallExpression[136,156]
                callee: MemberExpression[136,145]
                  object: Identifier[136,142] name="Object"
                  property: Identifier[143,145] name="is"
                arguments[0]: Identifier[146,151] name="value"
                arguments[1]: UnaryExpression[153,155] prefix operator="-"
                  argument: Literal[154,155] value=0 raw="0"
              consequent: Literal[159,163] value="-0" raw="\"-0\""
              alternate: CallExpression[166,179]
                callee: Identifier[166,172] name="String"
                arguments: Identifier[173,178] name="value"
            alternate: Identifier[182,187] name="value"
```

## prints {"mode":"beautify"}: code

```
const f = (x) => x + 1;
globalThis.result = [f(2), f(2)];
console.log(
  JSON.stringify(
    globalThis.result,
    (key, value) => typeof value === "number" ? Object.is(
      value,
      -0
    ) ? "-0" : String(value) : value
  )
);
```

## prints {"mode":"minify"}: code

```
const f=x=>x+1;globalThis.result=[f(2),f(2)];console.log(JSON.stringify(globalThis.result,(key,value)=>typeof value==="number"?Object.is(value,-0)?"-0":String(value):value));
```

## prints {"compress":{"toplevel":true,"top_retain":"f"},"mangle":false,"mode":"minify","module":false,"ecma":2020}: code

```
let f=x=>x+1;globalThis.result=[3,3],console.log(JSON.stringify(globalThis.result,(key,value)=>`number`==typeof value?Object.is(value,-0)?`-0`:String(value):value));
```

## prints {"mode":"copy"}: code

```
const f=x=>x+1;globalThis.result=[f(2),f(2)];
console.log(JSON.stringify(globalThis.result, (key, value) => typeof value === "number" ? Object.is(value, -0) ? "-0" : String(value) : value));

```
