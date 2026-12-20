## tokenizes: tokens

```
const[0,5] name[6,7] =[7,8] name[8,9] =>[9,11] ([11,12] )[12,13] =>[13,15] ([15,16] {[16,17] name[17,18] }[18,19] )[19,20] ;[20,21] const[21,26] name[27,28] =[28,29] name[29,30] ([30,31] num[31,32] )[32,33] ,[33,34] name[34,35] =[35,36] name[36,37] ([37,38] num[38,39] )[39,40] ;[40,41] name[41,51] .[51,52] name[52,58] =[58,59] [[59,60] name[60,61] ([61,62] )[62,63] ,[63,64] name[64,65] ([65,66] )[66,67] ][67,68] ;[68,69] name[70,77] .[77,78] name[78,81] ([81,82] name[82,86] .[86,87] name[87,96] ([96,97] name[97,107] .[107,108] name[108,114] ,[114,115] ([116,117] name[117,120] ,[120,121] name[122,127] )[127,128] =>[129,131] typeof[132,138] name[139,144] ==/!=/===/!==[145,148] string[149,157|150,156]="number" ?[158,159] name[160,166] .[166,167] name[167,169] ([169,170] name[170,175] ,[175,176] +/-[177,178] num[178,179] )[179,180] ?[181,182] string[183,187|184,186]="-0" :[188,189] name[190,196] ([196,197] name[197,202] )[202,203] :[204,205] name[206,211] )[211,212] )[212,213] ;[213,214] end=215
```

## parses: tree

```
Program[0,215] sourceType="module"
  body[0]: VariableDeclaration[0,21] kind="const"
    declarations: VariableDeclarator[6,20]
      id: Identifier[6,7] name="f"
      init: ArrowFunctionExpression[8,20] expression
        params: Identifier[8,9] name="x"
        body: ArrowFunctionExpression[11,20] expression
          body: ObjectExpression[16,19]
            properties: Property[17,18] shorthand kind="init"
              key: Identifier[17,18] name="x"
              value: Identifier[17,18] name="x"
  body[1]: VariableDeclaration[21,41] kind="const"
    declarations[0]: VariableDeclarator[27,33]
      id: Identifier[27,28] name="a"
      init: CallExpression[29,33]
        callee: Identifier[29,30] name="f"
        arguments: Literal[31,32] value=2 raw="2"
    declarations[1]: VariableDeclarator[34,40]
      id: Identifier[34,35] name="b"
      init: CallExpression[36,40]
        callee: Identifier[36,37] name="f"
        arguments: Literal[38,39] value=2 raw="2"
  body[2]: ExpressionStatement[41,69]
    expression: AssignmentExpression[41,68] operator="="
      left: MemberExpression[41,58]
        object: Identifier[41,51] name="globalThis"
        property: Identifier[52,58] name="result"
      right: ArrayExpression[59,68]
        elements[0]: CallExpression[60,63]
          callee: Identifier[60,61] name="a"
        elements[1]: CallExpression[64,67]
          callee: Identifier[64,65] name="b"
  body[3]: ExpressionStatement[70,214]
    expression: CallExpression[70,213]
      callee: MemberExpression[70,81]
        object: Identifier[70,77] name="console"
        property: Identifier[78,81] name="log"
      arguments: CallExpression[82,212]
        callee: MemberExpression[82,96]
          object: Identifier[82,86] name="JSON"
          property: Identifier[87,96] name="stringify"
        arguments[0]: MemberExpression[97,114]
          object: Identifier[97,107] name="globalThis"
          property: Identifier[108,114] name="result"
        arguments[1]: ArrowFunctionExpression[116,211] expression
          params[0]: Identifier[117,120] name="key"
          params[1]: Identifier[122,127] name="value"
          body: ConditionalExpression[132,211]
            test: BinaryExpression[132,157] operator="==="
              left: UnaryExpression[132,144] prefix operator="typeof"
                argument: Identifier[139,144] name="value"
              right: Literal[149,157] value="number" raw="\"number\""
            consequent: ConditionalExpression[160,203]
              test: CallExpression[160,180]
                callee: MemberExpression[160,169]
                  object: Identifier[160,166] name="Object"
                  property: Identifier[167,169] name="is"
                arguments[0]: Identifier[170,175] name="value"
                arguments[1]: UnaryExpression[177,179] prefix operator="-"
                  argument: Literal[178,179] value=0 raw="0"
              consequent: Literal[183,187] value="-0" raw="\"-0\""
              alternate: CallExpression[190,203]
                callee: Identifier[190,196] name="String"
                arguments: Identifier[197,202] name="value"
            alternate: Identifier[206,211] name="value"
```

## prints {"mode":"beautify"}: code

```
const f = (x) => () => ({ x: x });
const a = f(2), b = f(2);
globalThis.result = [a(), b()];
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
const f=x=>()=>({x:x});const a=f(2),b=f(2);globalThis.result=[a(),b()];console.log(JSON.stringify(globalThis.result,(key,value)=>typeof value==="number"?Object.is(value,-0)?"-0":String(value):value));
```

## prints {"compress":{"toplevel":true},"mangle":false,"mode":"minify","module":false,"ecma":2020}: code

```
let f=x=>()=>({x}),a=f(2),b=f(2);globalThis.result=[a(),b()],console.log(JSON.stringify(globalThis.result,(key,value)=>`number`==typeof value?Object.is(value,-0)?`-0`:String(value):value));
```

## prints {"mode":"copy"}: code

```
const f=x=>()=>({x});const a=f(2),b=f(2);globalThis.result=[a(),b()];
console.log(JSON.stringify(globalThis.result, (key, value) => typeof value === "number" ? Object.is(value, -0) ? "-0" : String(value) : value));

```
