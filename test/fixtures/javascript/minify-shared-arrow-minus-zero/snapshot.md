## tokenizes: tokens

```
const[0,5] name[6,7] =[7,8] name[8,9] =>[9,11] num[11,12] /[12,13] name[13,14] ;[14,15] name[15,25] .[25,26] name[26,32] =[32,33] [[33,34] name[34,35] ([35,36] +/-[36,37] num[37,38] )[38,39] ,[39,40] name[40,41] ([41,42] +/-[42,43] num[43,44] )[44,45] ][45,46] ;[46,47] name[48,55] .[55,56] name[56,59] ([59,60] name[60,64] .[64,65] name[65,74] ([74,75] name[75,85] .[85,86] name[86,92] ,[92,93] ([94,95] name[95,98] ,[98,99] name[100,105] )[105,106] =>[107,109] typeof[110,116] name[117,122] ==/!=/===/!==[123,126] string[127,135|128,134]="number" ?[136,137] name[138,144] .[144,145] name[145,147] ([147,148] name[148,153] ,[153,154] +/-[155,156] num[156,157] )[157,158] ?[159,160] string[161,165|162,164]="-0" :[166,167] name[168,174] ([174,175] name[175,180] )[180,181] :[182,183] name[184,189] )[189,190] )[190,191] ;[191,192] end=193
```

## parses: tree

```
Program[0,193] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,7] name="f"
      init: ArrowFunctionExpression[8,14] expression
        params: Identifier[8,9] name="x"
        body: BinaryExpression[11,14] operator="/"
          left: Literal[11,12] value=1 raw="1"
          right: Identifier[13,14] name="x"
  body[1]: ExpressionStatement[15,47]
    expression: AssignmentExpression[15,46] operator="="
      left: MemberExpression[15,32]
        object: Identifier[15,25] name="globalThis"
        property: Identifier[26,32] name="result"
      right: ArrayExpression[33,46]
        elements[0]: CallExpression[34,39]
          callee: Identifier[34,35] name="f"
          arguments: UnaryExpression[36,38] prefix operator="-"
            argument: Literal[37,38] value=0 raw="0"
        elements[1]: CallExpression[40,45]
          callee: Identifier[40,41] name="f"
          arguments: UnaryExpression[42,44] prefix operator="-"
            argument: Literal[43,44] value=0 raw="0"
  body[2]: ExpressionStatement[48,192]
    expression: CallExpression[48,191]
      callee: MemberExpression[48,59]
        object: Identifier[48,55] name="console"
        property: Identifier[56,59] name="log"
      arguments: CallExpression[60,190]
        callee: MemberExpression[60,74]
          object: Identifier[60,64] name="JSON"
          property: Identifier[65,74] name="stringify"
        arguments[0]: MemberExpression[75,92]
          object: Identifier[75,85] name="globalThis"
          property: Identifier[86,92] name="result"
        arguments[1]: ArrowFunctionExpression[94,189] expression
          params[0]: Identifier[95,98] name="key"
          params[1]: Identifier[100,105] name="value"
          body: ConditionalExpression[110,189]
            test: BinaryExpression[110,135] operator="==="
              left: UnaryExpression[110,122] prefix operator="typeof"
                argument: Identifier[117,122] name="value"
              right: Literal[127,135] value="number" raw="\"number\""
            consequent: ConditionalExpression[138,181]
              test: CallExpression[138,158]
                callee: MemberExpression[138,147]
                  object: Identifier[138,144] name="Object"
                  property: Identifier[145,147] name="is"
                arguments[0]: Identifier[148,153] name="value"
                arguments[1]: UnaryExpression[155,157] prefix operator="-"
                  argument: Literal[156,157] value=0 raw="0"
              consequent: Literal[161,165] value="-0" raw="\"-0\""
              alternate: CallExpression[168,181]
                callee: Identifier[168,174] name="String"
                arguments: Identifier[175,180] name="value"
            alternate: Identifier[184,189] name="value"
```

## prints {"mode":"beautify"}: code

```
const f = (x) => 1 / x;
globalThis.result = [f(-0), f(-0)];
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
const f=x=>1/x;globalThis.result=[f(-0),f(-0)];console.log(JSON.stringify(globalThis.result,(key,value)=>typeof value==="number"?Object.is(value,-0)?"-0":String(value):value));
```

## prints {"compress":{"toplevel":true},"mangle":false,"mode":"minify","module":false,"ecma":2020}: code

```
globalThis.result=[1/(-0),1/(-0)],console.log(JSON.stringify(globalThis.result,(key,value)=>`number`==typeof value?Object.is(value,-0)?`-0`:String(value):value));
```

## prints {"mode":"copy"}: code

```
const f=x=>1/x;globalThis.result=[f(-0),f(-0)];
console.log(JSON.stringify(globalThis.result, (key, value) => typeof value === "number" ? Object.is(value, -0) ? "-0" : String(value) : value));

```
