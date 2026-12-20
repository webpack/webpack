## tokenizes: tokens

```
const[0,5] name[6,7] =[7,8] name[8,9] =>[9,11] name[11,12] +/-[12,13] num[13,14] ;[14,15] name[15,25] .[25,26] name[26,32] =[32,33] [[33,34] name[34,35] ([35,36] ...[36,39] [[39,40] num[40,41] ][41,42] )[42,43] ,[43,44] name[44,45] ([45,46] ...[46,49] [[49,50] num[50,51] ][51,52] )[52,53] ][53,54] ;[54,55] name[56,63] .[63,64] name[64,67] ([67,68] name[68,72] .[72,73] name[73,82] ([82,83] name[83,93] .[93,94] name[94,100] ,[100,101] ([102,103] name[103,106] ,[106,107] name[108,113] )[113,114] =>[115,117] typeof[118,124] name[125,130] ==/!=/===/!==[131,134] string[135,143|136,142]="number" ?[144,145] name[146,152] .[152,153] name[153,155] ([155,156] name[156,161] ,[161,162] +/-[163,164] num[164,165] )[165,166] ?[167,168] string[169,173|170,172]="-0" :[174,175] name[176,182] ([182,183] name[183,188] )[188,189] :[190,191] name[192,197] )[197,198] )[198,199] ;[199,200] end=201
```

## parses: tree

```
Program[0,201] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,7] name="f"
      init: ArrowFunctionExpression[8,14] expression
        params: Identifier[8,9] name="x"
        body: BinaryExpression[11,14] operator="+"
          left: Identifier[11,12] name="x"
          right: Literal[13,14] value=1 raw="1"
  body[1]: ExpressionStatement[15,55]
    expression: AssignmentExpression[15,54] operator="="
      left: MemberExpression[15,32]
        object: Identifier[15,25] name="globalThis"
        property: Identifier[26,32] name="result"
      right: ArrayExpression[33,54]
        elements[0]: CallExpression[34,43]
          callee: Identifier[34,35] name="f"
          arguments: SpreadElement[36,42]
            argument: ArrayExpression[39,42]
              elements: Literal[40,41] value=2 raw="2"
        elements[1]: CallExpression[44,53]
          callee: Identifier[44,45] name="f"
          arguments: SpreadElement[46,52]
            argument: ArrayExpression[49,52]
              elements: Literal[50,51] value=2 raw="2"
  body[2]: ExpressionStatement[56,200]
    expression: CallExpression[56,199]
      callee: MemberExpression[56,67]
        object: Identifier[56,63] name="console"
        property: Identifier[64,67] name="log"
      arguments: CallExpression[68,198]
        callee: MemberExpression[68,82]
          object: Identifier[68,72] name="JSON"
          property: Identifier[73,82] name="stringify"
        arguments[0]: MemberExpression[83,100]
          object: Identifier[83,93] name="globalThis"
          property: Identifier[94,100] name="result"
        arguments[1]: ArrowFunctionExpression[102,197] expression
          params[0]: Identifier[103,106] name="key"
          params[1]: Identifier[108,113] name="value"
          body: ConditionalExpression[118,197]
            test: BinaryExpression[118,143] operator="==="
              left: UnaryExpression[118,130] prefix operator="typeof"
                argument: Identifier[125,130] name="value"
              right: Literal[135,143] value="number" raw="\"number\""
            consequent: ConditionalExpression[146,189]
              test: CallExpression[146,166]
                callee: MemberExpression[146,155]
                  object: Identifier[146,152] name="Object"
                  property: Identifier[153,155] name="is"
                arguments[0]: Identifier[156,161] name="value"
                arguments[1]: UnaryExpression[163,165] prefix operator="-"
                  argument: Literal[164,165] value=0 raw="0"
              consequent: Literal[169,173] value="-0" raw="\"-0\""
              alternate: CallExpression[176,189]
                callee: Identifier[176,182] name="String"
                arguments: Identifier[183,188] name="value"
            alternate: Identifier[192,197] name="value"
```

## prints {"mode":"beautify"}: code

```
const f = (x) => x + 1;
globalThis.result = [f(...[2]), f(...[2])];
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
const f=x=>x+1;globalThis.result=[f(...[2]),f(...[2])];console.log(JSON.stringify(globalThis.result,(key,value)=>typeof value==="number"?Object.is(value,-0)?"-0":String(value):value));
```

## prints {"compress":{"toplevel":true},"mangle":false,"mode":"minify","module":false,"ecma":2020}: code

```
globalThis.result=[3,3],console.log(JSON.stringify(globalThis.result,(key,value)=>`number`==typeof value?Object.is(value,-0)?`-0`:String(value):value));
```

## prints {"mode":"copy"}: code

```
const f=x=>x+1;globalThis.result=[f(...[2]),f(...[2])];
console.log(JSON.stringify(globalThis.result, (key, value) => typeof value === "number" ? Object.is(value, -0) ? "-0" : String(value) : value));

```
