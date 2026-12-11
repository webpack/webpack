## tokenizes: tokens

```
name[0,10] .[10,11] name[11,17] =[17,18] {[18,19] name[19,28] :[28,29] num[29,30] ,[30,31] name[31,34] :[34,35] num[35,36] }[36,37] ;[37,38] name[38,45] .[45,46] name[46,49] ([49,50] name[50,56] .[56,57] name[57,66] ,[66,67] name[67,73] .[73,74] name[74,77] )[77,78] end=78
```

## parses: tree

```
Program[0,78] sourceType="module"
  body[0]: ExpressionStatement[0,38]
    expression: AssignmentExpression[0,37] operator="="
      left: MemberExpression[0,17]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,17] name="Number"
      right: ObjectExpression[18,37]
        properties[0]: Property[19,30] kind="init"
          key: Identifier[19,28] name="MIN_VALUE"
          value: Literal[29,30] value=1 raw="1"
        properties[1]: Property[31,36] kind="init"
          key: Identifier[31,34] name="NaN"
          value: Literal[35,36] value=2 raw="2"
  body[1]: ExpressionStatement[38,78]
    expression: CallExpression[38,78]
      callee: MemberExpression[38,49]
        object: Identifier[38,45] name="console"
        property: Identifier[46,49] name="log"
      arguments[0]: MemberExpression[50,66]
        object: Identifier[50,56] name="Number"
        property: Identifier[57,66] name="MIN_VALUE"
      arguments[1]: MemberExpression[67,77]
        object: Identifier[67,73] name="Number"
        property: Identifier[74,77] name="NaN"
```

## prints {"mode":"beautify"}: code

```
globalThis.Number = { MIN_VALUE: 1, NaN: 2 };
console.log(Number.MIN_VALUE, Number.NaN);
```

## prints {"mode":"minify"}: code

```
globalThis.Number={MIN_VALUE:1,NaN:2};console.log(Number.MIN_VALUE,Number.NaN);
```

## prints {"mode":"minify","compress":{"pristineGlobals":true},"mangle":false}: code

```
globalThis.Number={MIN_VALUE:1,NaN:2},console.log(Number.MIN_VALUE,Number.NaN);
```

## prints {"mode":"copy"}: code

```
globalThis.Number={MIN_VALUE:1,NaN:2};console.log(Number.MIN_VALUE,Number.NaN)
```
