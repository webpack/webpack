## tokenizes: tokens

```
const[0,5] name[6,7] =[7,8] name[8,9] =>[9,11] ([11,12] )[12,13] =>[13,15] name[15,16] ;[16,17] const[17,22] name[23,24] =[24,25] name[25,26] ([26,27] num[27,28] )[28,29] ,[29,30] name[30,31] =[31,32] name[32,33] ([33,34] num[34,35] )[35,36] ;[36,37] name[37,47] .[47,48] name[48,54] =[54,55] [[55,56] name[56,57] ==/!=/===/!==[57,60] name[60,61] ,[61,62] name[62,63] ([63,64] )[64,65] ,[65,66] name[66,67] ([67,68] )[68,69] ][69,70] ;[70,71] name[72,79] .[79,80] name[80,83] ([83,84] name[84,88] .[88,89] name[89,98] ([98,99] name[99,109] .[109,110] name[110,116] ,[116,117] ([118,119] name[119,122] ,[122,123] name[124,129] )[129,130] =>[131,133] typeof[134,140] name[141,146] ==/!=/===/!==[147,150] string[151,159|152,158]="number" ?[160,161] name[162,168] .[168,169] name[169,171] ([171,172] name[172,177] ,[177,178] +/-[179,180] num[180,181] )[181,182] ?[183,184] string[185,189|186,188]="-0" :[190,191] name[192,198] ([198,199] name[199,204] )[204,205] :[206,207] name[208,213] )[213,214] )[214,215] ;[215,216] end=217
```

## parses: tree

```
Program[0,217] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="const"
    declarations: VariableDeclarator[6,16]
      id: Identifier[6,7] name="f"
      init: ArrowFunctionExpression[8,16] expression
        params: Identifier[8,9] name="x"
        body: ArrowFunctionExpression[11,16] expression
          body: Identifier[15,16] name="x"
  body[1]: VariableDeclaration[17,37] kind="const"
    declarations[0]: VariableDeclarator[23,29]
      id: Identifier[23,24] name="a"
      init: CallExpression[25,29]
        callee: Identifier[25,26] name="f"
        arguments: Literal[27,28] value=2 raw="2"
    declarations[1]: VariableDeclarator[30,36]
      id: Identifier[30,31] name="b"
      init: CallExpression[32,36]
        callee: Identifier[32,33] name="f"
        arguments: Literal[34,35] value=2 raw="2"
  body[2]: ExpressionStatement[37,71]
    expression: AssignmentExpression[37,70] operator="="
      left: MemberExpression[37,54]
        object: Identifier[37,47] name="globalThis"
        property: Identifier[48,54] name="result"
      right: ArrayExpression[55,70]
        elements[0]: BinaryExpression[56,61] operator="==="
          left: Identifier[56,57] name="a"
          right: Identifier[60,61] name="b"
        elements[1]: CallExpression[62,65]
          callee: Identifier[62,63] name="a"
        elements[2]: CallExpression[66,69]
          callee: Identifier[66,67] name="b"
  body[3]: ExpressionStatement[72,216]
    expression: CallExpression[72,215]
      callee: MemberExpression[72,83]
        object: Identifier[72,79] name="console"
        property: Identifier[80,83] name="log"
      arguments: CallExpression[84,214]
        callee: MemberExpression[84,98]
          object: Identifier[84,88] name="JSON"
          property: Identifier[89,98] name="stringify"
        arguments[0]: MemberExpression[99,116]
          object: Identifier[99,109] name="globalThis"
          property: Identifier[110,116] name="result"
        arguments[1]: ArrowFunctionExpression[118,213] expression
          params[0]: Identifier[119,122] name="key"
          params[1]: Identifier[124,129] name="value"
          body: ConditionalExpression[134,213]
            test: BinaryExpression[134,159] operator="==="
              left: UnaryExpression[134,146] prefix operator="typeof"
                argument: Identifier[141,146] name="value"
              right: Literal[151,159] value="number" raw="\"number\""
            consequent: ConditionalExpression[162,205]
              test: CallExpression[162,182]
                callee: MemberExpression[162,171]
                  object: Identifier[162,168] name="Object"
                  property: Identifier[169,171] name="is"
                arguments[0]: Identifier[172,177] name="value"
                arguments[1]: UnaryExpression[179,181] prefix operator="-"
                  argument: Literal[180,181] value=0 raw="0"
              consequent: Literal[185,189] value="-0" raw="\"-0\""
              alternate: CallExpression[192,205]
                callee: Identifier[192,198] name="String"
                arguments: Identifier[199,204] name="value"
            alternate: Identifier[208,213] name="value"
```

## prints {"mode":"beautify"}: code

```
const f = (x) => () => x;
const a = f(2), b = f(2);
globalThis.result = [a === b, a(), b()];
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
const f=x=>()=>x;const a=f(2),b=f(2);globalThis.result=[a===b,a(),b()];console.log(JSON.stringify(globalThis.result,(key,value)=>typeof value==="number"?Object.is(value,-0)?"-0":String(value):value));
```

## prints {"compress":{"toplevel":true},"mangle":false,"mode":"minify","module":false,"ecma":2020}: code

```
let f=x=>()=>x,a=f(2),b=f(2);globalThis.result=[a===b,a(),b()],console.log(JSON.stringify(globalThis.result,(key,value)=>`number`==typeof value?Object.is(value,-0)?`-0`:String(value):value));
```

## prints {"mode":"copy"}: code

```
const f=x=>()=>x;const a=f(2),b=f(2);globalThis.result=[a===b,a(),b()];
console.log(JSON.stringify(globalThis.result, (key, value) => typeof value === "number" ? Object.is(value, -0) ? "-0" : String(value) : value));

```
