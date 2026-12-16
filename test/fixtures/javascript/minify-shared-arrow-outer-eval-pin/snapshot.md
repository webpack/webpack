## tokenizes: tokens

```
const[0,5] name[6,7] =[7,8] name[8,9] =>[9,11] name[11,12] +/-[12,13] num[13,14] ;[14,15] name[15,25] .[25,26] name[26,32] =[32,33] [[33,34] name[34,35] ([35,36] num[36,37] )[37,38] ,[38,39] name[39,40] ([40,41] num[41,42] )[42,43] ,[43,44] name[44,48] ([48,49] string[49,55|50,54]="f(9)" )[55,56] ][56,57] ;[57,58] name[59,66] .[66,67] name[67,70] ([70,71] name[71,75] .[75,76] name[76,85] ([85,86] name[86,96] .[96,97] name[97,103] ,[103,104] ([105,106] name[106,109] ,[109,110] name[111,116] )[116,117] =>[118,120] typeof[121,127] name[128,133] ==/!=/===/!==[134,137] string[138,146|139,145]="number" ?[147,148] name[149,155] .[155,156] name[156,158] ([158,159] name[159,164] ,[164,165] +/-[166,167] num[167,168] )[168,169] ?[170,171] string[172,176|173,175]="-0" :[177,178] name[179,185] ([185,186] name[186,191] )[191,192] :[193,194] name[195,200] )[200,201] )[201,202] ;[202,203] end=204
```

## parses: tree

```
Program[0,204] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,7] name="f"
      init: ArrowFunctionExpression[8,14] expression
        params: Identifier[8,9] name="x"
        body: BinaryExpression[11,14] operator="+"
          left: Identifier[11,12] name="x"
          right: Literal[13,14] value=1 raw="1"
  body[1]: ExpressionStatement[15,58]
    expression: AssignmentExpression[15,57] operator="="
      left: MemberExpression[15,32]
        object: Identifier[15,25] name="globalThis"
        property: Identifier[26,32] name="result"
      right: ArrayExpression[33,57]
        elements[0]: CallExpression[34,38]
          callee: Identifier[34,35] name="f"
          arguments: Literal[36,37] value=2 raw="2"
        elements[1]: CallExpression[39,43]
          callee: Identifier[39,40] name="f"
          arguments: Literal[41,42] value=2 raw="2"
        elements[2]: CallExpression[44,56]
          callee: Identifier[44,48] name="eval"
          arguments: Literal[49,55] value="f(9)" raw="\"f(9)\""
  body[2]: ExpressionStatement[59,203]
    expression: CallExpression[59,202]
      callee: MemberExpression[59,70]
        object: Identifier[59,66] name="console"
        property: Identifier[67,70] name="log"
      arguments: CallExpression[71,201]
        callee: MemberExpression[71,85]
          object: Identifier[71,75] name="JSON"
          property: Identifier[76,85] name="stringify"
        arguments[0]: MemberExpression[86,103]
          object: Identifier[86,96] name="globalThis"
          property: Identifier[97,103] name="result"
        arguments[1]: ArrowFunctionExpression[105,200] expression
          params[0]: Identifier[106,109] name="key"
          params[1]: Identifier[111,116] name="value"
          body: ConditionalExpression[121,200]
            test: BinaryExpression[121,146] operator="==="
              left: UnaryExpression[121,133] prefix operator="typeof"
                argument: Identifier[128,133] name="value"
              right: Literal[138,146] value="number" raw="\"number\""
            consequent: ConditionalExpression[149,192]
              test: CallExpression[149,169]
                callee: MemberExpression[149,158]
                  object: Identifier[149,155] name="Object"
                  property: Identifier[156,158] name="is"
                arguments[0]: Identifier[159,164] name="value"
                arguments[1]: UnaryExpression[166,168] prefix operator="-"
                  argument: Literal[167,168] value=0 raw="0"
              consequent: Literal[172,176] value="-0" raw="\"-0\""
              alternate: CallExpression[179,192]
                callee: Identifier[179,185] name="String"
                arguments: Identifier[186,191] name="value"
            alternate: Identifier[195,200] name="value"
```

## prints {"mode":"beautify"}: code

```
const f = (x) => x + 1;
globalThis.result = [f(2), f(2), eval("f(9)")];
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
const f=x=>x+1;globalThis.result=[f(2),f(2),eval("f(9)")];console.log(JSON.stringify(globalThis.result,(key,value)=>typeof value==="number"?Object.is(value,-0)?"-0":String(value):value));
```

## prints {"compress":{"toplevel":true},"mangle":false,"mode":"minify","module":false,"ecma":2020}: code

```
const f=x=>x+1;globalThis.result=[f(2),f(2),eval(`f(9)`)],console.log(JSON.stringify(globalThis.result,(key,value)=>`number`==typeof value?Object.is(value,-0)?`-0`:String(value):value));
```

## prints {"mode":"copy"}: code

```
const f=x=>x+1;globalThis.result=[f(2),f(2),eval("f(9)")];
console.log(JSON.stringify(globalThis.result, (key, value) => typeof value === "number" ? Object.is(value, -0) ? "-0" : String(value) : value));

```
