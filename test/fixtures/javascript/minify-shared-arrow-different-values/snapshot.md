## tokenizes: tokens

```
const[0,5] name[6,7] =[7,8] name[8,9] =>[9,11] name[11,12] ?[12,13] string[13,18|14,17]="yes" :[18,19] string[19,23|20,22]="no" ;[23,24] name[24,34] .[34,35] name[35,41] =[41,42] [[42,43] name[43,44] ([44,45] num[45,46] )[46,47] ,[47,48] name[48,49] ([49,50] num[50,51] )[51,52] ][52,53] ;[53,54] name[55,62] .[62,63] name[63,66] ([66,67] name[67,71] .[71,72] name[72,81] ([81,82] name[82,92] .[92,93] name[93,99] ,[99,100] ([101,102] name[102,105] ,[105,106] name[107,112] )[112,113] =>[114,116] typeof[117,123] name[124,129] ==/!=/===/!==[130,133] string[134,142|135,141]="number" ?[143,144] name[145,151] .[151,152] name[152,154] ([154,155] name[155,160] ,[160,161] +/-[162,163] num[163,164] )[164,165] ?[166,167] string[168,172|169,171]="-0" :[173,174] name[175,181] ([181,182] name[182,187] )[187,188] :[189,190] name[191,196] )[196,197] )[197,198] ;[198,199] end=200
```

## parses: tree

```
Program[0,200] sourceType="module"
  body[0]: VariableDeclaration[0,24] kind="const"
    declarations: VariableDeclarator[6,23]
      id: Identifier[6,7] name="f"
      init: ArrowFunctionExpression[8,23] expression
        params: Identifier[8,9] name="x"
        body: ConditionalExpression[11,23]
          test: Identifier[11,12] name="x"
          consequent: Literal[13,18] value="yes" raw="\"yes\""
          alternate: Literal[19,23] value="no" raw="\"no\""
  body[1]: ExpressionStatement[24,54]
    expression: AssignmentExpression[24,53] operator="="
      left: MemberExpression[24,41]
        object: Identifier[24,34] name="globalThis"
        property: Identifier[35,41] name="result"
      right: ArrayExpression[42,53]
        elements[0]: CallExpression[43,47]
          callee: Identifier[43,44] name="f"
          arguments: Literal[45,46] value=0 raw="0"
        elements[1]: CallExpression[48,52]
          callee: Identifier[48,49] name="f"
          arguments: Literal[50,51] value=1 raw="1"
  body[2]: ExpressionStatement[55,199]
    expression: CallExpression[55,198]
      callee: MemberExpression[55,66]
        object: Identifier[55,62] name="console"
        property: Identifier[63,66] name="log"
      arguments: CallExpression[67,197]
        callee: MemberExpression[67,81]
          object: Identifier[67,71] name="JSON"
          property: Identifier[72,81] name="stringify"
        arguments[0]: MemberExpression[82,99]
          object: Identifier[82,92] name="globalThis"
          property: Identifier[93,99] name="result"
        arguments[1]: ArrowFunctionExpression[101,196] expression
          params[0]: Identifier[102,105] name="key"
          params[1]: Identifier[107,112] name="value"
          body: ConditionalExpression[117,196]
            test: BinaryExpression[117,142] operator="==="
              left: UnaryExpression[117,129] prefix operator="typeof"
                argument: Identifier[124,129] name="value"
              right: Literal[134,142] value="number" raw="\"number\""
            consequent: ConditionalExpression[145,188]
              test: CallExpression[145,165]
                callee: MemberExpression[145,154]
                  object: Identifier[145,151] name="Object"
                  property: Identifier[152,154] name="is"
                arguments[0]: Identifier[155,160] name="value"
                arguments[1]: UnaryExpression[162,164] prefix operator="-"
                  argument: Literal[163,164] value=0 raw="0"
              consequent: Literal[168,172] value="-0" raw="\"-0\""
              alternate: CallExpression[175,188]
                callee: Identifier[175,181] name="String"
                arguments: Identifier[182,187] name="value"
            alternate: Identifier[191,196] name="value"
```

## prints {"mode":"beautify"}: code

```
const f = (x) => x ? "yes" : "no";
globalThis.result = [f(0), f(1)];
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
const f=x=>x?"yes":"no";globalThis.result=[f(0),f(1)];console.log(JSON.stringify(globalThis.result,(key,value)=>typeof value==="number"?Object.is(value,-0)?"-0":String(value):value));
```

## prints {"compress":{"toplevel":true},"mangle":false,"mode":"minify","module":false,"ecma":2020}: code

```
let f=x=>x?`yes`:`no`;globalThis.result=[`no`,f(1)],console.log(JSON.stringify(globalThis.result,(key,value)=>`number`==typeof value?Object.is(value,-0)?`-0`:String(value):value));
```

## prints {"mode":"copy"}: code

```
const f=x=>x?"yes":"no";globalThis.result=[f(0),f(1)];
console.log(JSON.stringify(globalThis.result, (key, value) => typeof value === "number" ? Object.is(value, -0) ? "-0" : String(value) : value));

```
