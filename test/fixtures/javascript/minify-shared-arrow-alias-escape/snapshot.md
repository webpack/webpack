## tokenizes: tokens

```
const[0,5] name[6,7] =[7,8] name[8,9] =>[9,11] name[11,12] +/-[12,13] num[13,14] ;[14,15] name[15,25] .[25,26] name[26,27] =[27,28] name[28,29] ;[29,30] name[30,40] .[40,41] name[41,47] =[47,48] [[48,49] name[49,50] ([50,51] num[51,52] )[52,53] ,[53,54] name[54,55] ([55,56] num[56,57] )[57,58] ,[58,59] name[59,60] ([60,61] num[61,62] )[62,63] ][63,64] ;[64,65] name[66,73] .[73,74] name[74,77] ([77,78] name[78,82] .[82,83] name[83,92] ([92,93] name[93,103] .[103,104] name[104,110] ,[110,111] ([112,113] name[113,116] ,[116,117] name[118,123] )[123,124] =>[125,127] typeof[128,134] name[135,140] ==/!=/===/!==[141,144] string[145,153|146,152]="number" ?[154,155] name[156,162] .[162,163] name[163,165] ([165,166] name[166,171] ,[171,172] +/-[173,174] num[174,175] )[175,176] ?[177,178] string[179,183|180,182]="-0" :[184,185] name[186,192] ([192,193] name[193,198] )[198,199] :[200,201] name[202,207] )[207,208] )[208,209] ;[209,210] end=211
```

## parses: tree

```
Program[0,211] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,7] name="f"
      init: ArrowFunctionExpression[8,14] expression
        params: Identifier[8,9] name="x"
        body: BinaryExpression[11,14] operator="+"
          left: Identifier[11,12] name="x"
          right: Literal[13,14] value=1 raw="1"
  body[1]: ExpressionStatement[15,30]
    expression: AssignmentExpression[15,29] operator="="
      left: MemberExpression[15,27]
        object: Identifier[15,25] name="globalThis"
        property: Identifier[26,27] name="g"
      right: Identifier[28,29] name="f"
  body[2]: ExpressionStatement[30,65]
    expression: AssignmentExpression[30,64] operator="="
      left: MemberExpression[30,47]
        object: Identifier[30,40] name="globalThis"
        property: Identifier[41,47] name="result"
      right: ArrayExpression[48,64]
        elements[0]: CallExpression[49,53]
          callee: Identifier[49,50] name="f"
          arguments: Literal[51,52] value=2 raw="2"
        elements[1]: CallExpression[54,58]
          callee: Identifier[54,55] name="f"
          arguments: Literal[56,57] value=2 raw="2"
        elements[2]: CallExpression[59,63]
          callee: Identifier[59,60] name="g"
          arguments: Literal[61,62] value=9 raw="9"
  body[3]: ExpressionStatement[66,210]
    expression: CallExpression[66,209]
      callee: MemberExpression[66,77]
        object: Identifier[66,73] name="console"
        property: Identifier[74,77] name="log"
      arguments: CallExpression[78,208]
        callee: MemberExpression[78,92]
          object: Identifier[78,82] name="JSON"
          property: Identifier[83,92] name="stringify"
        arguments[0]: MemberExpression[93,110]
          object: Identifier[93,103] name="globalThis"
          property: Identifier[104,110] name="result"
        arguments[1]: ArrowFunctionExpression[112,207] expression
          params[0]: Identifier[113,116] name="key"
          params[1]: Identifier[118,123] name="value"
          body: ConditionalExpression[128,207]
            test: BinaryExpression[128,153] operator="==="
              left: UnaryExpression[128,140] prefix operator="typeof"
                argument: Identifier[135,140] name="value"
              right: Literal[145,153] value="number" raw="\"number\""
            consequent: ConditionalExpression[156,199]
              test: CallExpression[156,176]
                callee: MemberExpression[156,165]
                  object: Identifier[156,162] name="Object"
                  property: Identifier[163,165] name="is"
                arguments[0]: Identifier[166,171] name="value"
                arguments[1]: UnaryExpression[173,175] prefix operator="-"
                  argument: Literal[174,175] value=0 raw="0"
              consequent: Literal[179,183] value="-0" raw="\"-0\""
              alternate: CallExpression[186,199]
                callee: Identifier[186,192] name="String"
                arguments: Identifier[193,198] name="value"
            alternate: Identifier[202,207] name="value"
```

## prints {"mode":"beautify"}: code

```
const f = (x) => x + 1;
globalThis.g = f;
globalThis.result = [f(2), f(2), g(9)];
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
const f=x=>x+1;globalThis.g=f;globalThis.result=[f(2),f(2),g(9)];console.log(JSON.stringify(globalThis.result,(key,value)=>typeof value==="number"?Object.is(value,-0)?"-0":String(value):value));
```

## prints {"compress":{"toplevel":true},"mangle":false,"mode":"minify","module":false,"ecma":2020}: code

```
let f=x=>x+1;globalThis.g=f,globalThis.result=[3,3,g(9)],console.log(JSON.stringify(globalThis.result,(key,value)=>`number`==typeof value?Object.is(value,-0)?`-0`:String(value):value));
```

## prints {"mode":"copy"}: code

```
const f=x=>x+1;globalThis.g=f;globalThis.result=[f(2),f(2),g(9)];
console.log(JSON.stringify(globalThis.result, (key, value) => typeof value === "number" ? Object.is(value, -0) ? "-0" : String(value) : value));

```
