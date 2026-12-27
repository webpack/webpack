## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] ([13,14] name[14,19] )[19,20] =>[21,23] name[24,31] ([31,32] name[32,37] )[37,38] ,[38,39] name[41,47] =[48,49] ([50,51] )[51,52] =>[53,55] name[56,63] ([63,64] {[64,65] }[65,66] )[66,67] ;[67,68] name[69,76] .[76,77] name[77,80] ([80,81] name[81,87] ([87,88] num[88,89] )[89,90] ,[90,91] name[92,98] ([98,99] string[99,102|100,101]="a" )[102,103] ,[103,104] name[105,111] ([111,112] )[112,113] )[113,114] ;[114,115] end=116
```

## parses: tree

```
Program[0,116] sourceType="module"
  body[0]: VariableDeclaration[0,68] kind="var"
    declarations[0]: VariableDeclarator[4,38]
      id: Identifier[4,10] name="truthy"
      init: ArrowFunctionExpression[13,38] expression
        params: Identifier[14,19] name="value"
        body: CallExpression[24,38]
          callee: Identifier[24,31] name="Boolean"
          arguments: Identifier[32,37] name="value"
    declarations[1]: VariableDeclarator[41,67]
      id: Identifier[41,47] name="object"
      init: ArrowFunctionExpression[50,67] expression
        body: CallExpression[56,67]
          callee: Identifier[56,63] name="Boolean"
          arguments: ObjectExpression[64,66]
  body[1]: ExpressionStatement[69,115]
    expression: CallExpression[69,114]
      callee: MemberExpression[69,80]
        object: Identifier[69,76] name="console"
        property: Identifier[77,80] name="log"
      arguments[0]: CallExpression[81,90]
        callee: Identifier[81,87] name="truthy"
        arguments: Literal[88,89] value=0 raw="0"
      arguments[1]: CallExpression[92,103]
        callee: Identifier[92,98] name="truthy"
        arguments: Literal[99,102] value="a" raw="\"a\""
      arguments[2]: CallExpression[105,113]
        callee: Identifier[105,111] name="object"
```

## prints {"mode":"beautify"}: code

```
var truthy = (value) => Boolean(value), object = () => Boolean({});
console.log(truthy(0), truthy("a"), object());
```

## prints {"mode":"minify"}: code

```
var truthy=value=>Boolean(value),object=()=>Boolean({});console.log(truthy(0),truthy("a"),object());
```

## prints {"mode":"minify","compress":{},"ecma":2020,"mangle":false}: code

```
var truthy=value=>!!value,object=()=>!0;console.log(truthy(0),truthy(`a`),object());
```

## prints {"mode":"copy"}: code

```
var truthy = (value) => Boolean(value),
	object = () => Boolean({});
console.log(truthy(0), truthy("a"), object());

```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true,"check":{"fixture":"variableScalars"}}: code

```
console.log(!1,!0,!0);
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true,"check":{"fixture":"variableScalars"}}: check

```
{"profiles":116,"actualScript":58,"actualModule":58,"recovered":true}
```
