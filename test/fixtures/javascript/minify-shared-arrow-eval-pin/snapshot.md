## tokenizes: tokens

```
const[0,5] name[6,7] =[7,8] name[8,9] =>[9,11] name[11,15] ([15,16] string[16,19|17,18]="x" )[19,20] ;[20,21] name[21,31] .[31,32] name[32,38] =[38,39] [[39,40] name[40,41] ([41,42] num[42,43] )[43,44] ,[44,45] name[45,46] ([46,47] num[47,48] )[48,49] ][49,50] ;[50,51] name[52,59] .[59,60] name[60,63] ([63,64] name[64,68] .[68,69] name[69,78] ([78,79] name[79,89] .[89,90] name[90,96] ,[96,97] ([98,99] name[99,102] ,[102,103] name[104,109] )[109,110] =>[111,113] typeof[114,120] name[121,126] ==/!=/===/!==[127,130] string[131,139|132,138]="number" ?[140,141] name[142,148] .[148,149] name[149,151] ([151,152] name[152,157] ,[157,158] +/-[159,160] num[160,161] )[161,162] ?[163,164] string[165,169|166,168]="-0" :[170,171] name[172,178] ([178,179] name[179,184] )[184,185] :[186,187] name[188,193] )[193,194] )[194,195] ;[195,196] end=197
```

## parses: tree

```
Program[0,197] sourceType="module"
  body[0]: VariableDeclaration[0,21] kind="const"
    declarations: VariableDeclarator[6,20]
      id: Identifier[6,7] name="f"
      init: ArrowFunctionExpression[8,20] expression
        params: Identifier[8,9] name="x"
        body: CallExpression[11,20]
          callee: Identifier[11,15] name="eval"
          arguments: Literal[16,19] value="x" raw="\"x\""
  body[1]: ExpressionStatement[21,51]
    expression: AssignmentExpression[21,50] operator="="
      left: MemberExpression[21,38]
        object: Identifier[21,31] name="globalThis"
        property: Identifier[32,38] name="result"
      right: ArrayExpression[39,50]
        elements[0]: CallExpression[40,44]
          callee: Identifier[40,41] name="f"
          arguments: Literal[42,43] value=2 raw="2"
        elements[1]: CallExpression[45,49]
          callee: Identifier[45,46] name="f"
          arguments: Literal[47,48] value=2 raw="2"
  body[2]: ExpressionStatement[52,196]
    expression: CallExpression[52,195]
      callee: MemberExpression[52,63]
        object: Identifier[52,59] name="console"
        property: Identifier[60,63] name="log"
      arguments: CallExpression[64,194]
        callee: MemberExpression[64,78]
          object: Identifier[64,68] name="JSON"
          property: Identifier[69,78] name="stringify"
        arguments[0]: MemberExpression[79,96]
          object: Identifier[79,89] name="globalThis"
          property: Identifier[90,96] name="result"
        arguments[1]: ArrowFunctionExpression[98,193] expression
          params[0]: Identifier[99,102] name="key"
          params[1]: Identifier[104,109] name="value"
          body: ConditionalExpression[114,193]
            test: BinaryExpression[114,139] operator="==="
              left: UnaryExpression[114,126] prefix operator="typeof"
                argument: Identifier[121,126] name="value"
              right: Literal[131,139] value="number" raw="\"number\""
            consequent: ConditionalExpression[142,185]
              test: CallExpression[142,162]
                callee: MemberExpression[142,151]
                  object: Identifier[142,148] name="Object"
                  property: Identifier[149,151] name="is"
                arguments[0]: Identifier[152,157] name="value"
                arguments[1]: UnaryExpression[159,161] prefix operator="-"
                  argument: Literal[160,161] value=0 raw="0"
              consequent: Literal[165,169] value="-0" raw="\"-0\""
              alternate: CallExpression[172,185]
                callee: Identifier[172,178] name="String"
                arguments: Identifier[179,184] name="value"
            alternate: Identifier[188,193] name="value"
```

## prints {"mode":"beautify"}: code

```
const f = (x) => eval("x");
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
const f=x=>eval("x");globalThis.result=[f(2),f(2)];console.log(JSON.stringify(globalThis.result,(key,value)=>typeof value==="number"?Object.is(value,-0)?"-0":String(value):value));
```

## prints {"compress":{"toplevel":true},"mangle":false,"mode":"minify","module":false,"ecma":2020}: code

```
const f=x=>eval(`x`);globalThis.result=[f(2),f(2)],console.log(JSON.stringify(globalThis.result,(key,value)=>`number`==typeof value?Object.is(value,-0)?`-0`:String(value):value));
```

## prints {"mode":"copy"}: code

```
const f=x=>eval("x");globalThis.result=[f(2),f(2)];
console.log(JSON.stringify(globalThis.result, (key, value) => typeof value === "number" ? Object.is(value, -0) ? "-0" : String(value) : value));

```
