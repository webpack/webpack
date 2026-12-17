## tokenizes: tokens

```
const[0,5] name[6,7] =[7,8] name[8,9] =>[9,11] name[11,12] ;[12,13] name[13,23] .[23,24] name[24,30] =[30,31] [[31,32] name[32,33] ([33,34] +/-[34,35] num[35,36] )[36,37] ,[37,38] name[38,39] ([39,40] num[40,41] )[41,42] ][42,43] ;[43,44] name[45,52] .[52,53] name[53,56] ([56,57] name[57,61] .[61,62] name[62,71] ([71,72] name[72,82] .[82,83] name[83,89] ,[89,90] ([91,92] name[92,95] ,[95,96] name[97,102] )[102,103] =>[104,106] typeof[107,113] name[114,119] ==/!=/===/!==[120,123] string[124,132|125,131]="number" ?[133,134] name[135,141] .[141,142] name[142,144] ([144,145] name[145,150] ,[150,151] +/-[152,153] num[153,154] )[154,155] ?[156,157] string[158,162|159,161]="-0" :[163,164] name[165,171] ([171,172] name[172,177] )[177,178] :[179,180] name[181,186] )[186,187] )[187,188] ;[188,189] end=190
```

## parses: tree

```
Program[0,190] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="const"
    declarations: VariableDeclarator[6,12]
      id: Identifier[6,7] name="f"
      init: ArrowFunctionExpression[8,12] expression
        params: Identifier[8,9] name="x"
        body: Identifier[11,12] name="x"
  body[1]: ExpressionStatement[13,44]
    expression: AssignmentExpression[13,43] operator="="
      left: MemberExpression[13,30]
        object: Identifier[13,23] name="globalThis"
        property: Identifier[24,30] name="result"
      right: ArrayExpression[31,43]
        elements[0]: CallExpression[32,37]
          callee: Identifier[32,33] name="f"
          arguments: UnaryExpression[34,36] prefix operator="-"
            argument: Literal[35,36] value=0 raw="0"
        elements[1]: CallExpression[38,42]
          callee: Identifier[38,39] name="f"
          arguments: Literal[40,41] value=0 raw="0"
  body[2]: ExpressionStatement[45,189]
    expression: CallExpression[45,188]
      callee: MemberExpression[45,56]
        object: Identifier[45,52] name="console"
        property: Identifier[53,56] name="log"
      arguments: CallExpression[57,187]
        callee: MemberExpression[57,71]
          object: Identifier[57,61] name="JSON"
          property: Identifier[62,71] name="stringify"
        arguments[0]: MemberExpression[72,89]
          object: Identifier[72,82] name="globalThis"
          property: Identifier[83,89] name="result"
        arguments[1]: ArrowFunctionExpression[91,186] expression
          params[0]: Identifier[92,95] name="key"
          params[1]: Identifier[97,102] name="value"
          body: ConditionalExpression[107,186]
            test: BinaryExpression[107,132] operator="==="
              left: UnaryExpression[107,119] prefix operator="typeof"
                argument: Identifier[114,119] name="value"
              right: Literal[124,132] value="number" raw="\"number\""
            consequent: ConditionalExpression[135,178]
              test: CallExpression[135,155]
                callee: MemberExpression[135,144]
                  object: Identifier[135,141] name="Object"
                  property: Identifier[142,144] name="is"
                arguments[0]: Identifier[145,150] name="value"
                arguments[1]: UnaryExpression[152,154] prefix operator="-"
                  argument: Literal[153,154] value=0 raw="0"
              consequent: Literal[158,162] value="-0" raw="\"-0\""
              alternate: CallExpression[165,178]
                callee: Identifier[165,171] name="String"
                arguments: Identifier[172,177] name="value"
            alternate: Identifier[181,186] name="value"
```

## prints {"mode":"beautify"}: code

```
const f = (x) => x;
globalThis.result = [f(-0), f(0)];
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
const f=x=>x;globalThis.result=[f(-0),f(0)];console.log(JSON.stringify(globalThis.result,(key,value)=>typeof value==="number"?Object.is(value,-0)?"-0":String(value):value));
```

## prints {"compress":{"toplevel":true},"mangle":false,"mode":"minify","module":false,"ecma":2020}: code

```
globalThis.result=[-0,0],console.log(JSON.stringify(globalThis.result,(key,value)=>`number`==typeof value?Object.is(value,-0)?`-0`:String(value):value));
```

## prints {"mode":"copy"}: code

```
const f=x=>x;globalThis.result=[f(-0),f(0)];
console.log(JSON.stringify(globalThis.result, (key, value) => typeof value === "number" ? Object.is(value, -0) ? "-0" : String(value) : value));

```
