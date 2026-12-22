## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] name[12,18] .[18,19] name[19,23] ([23,24] comment[24,29|26,27|24,26]/* {[29,30] name[30,31] :[31,32] num[32,33] }[33,34] )[34,35] .[35,36] name[36,40] ([40,41] )[41,42] ,[42,43] name[44,50] .[50,51] name[51,55] ([55,56] {[56,57] name[57,58] :[58,59] num[59,60] }[60,61] comment[61,66|63,64|61,63]/* )[66,67] .[67,68] name[68,74] )[74,75] end=75
```

## parses: tree

```
Program[0,75] sourceType="module"
  body: ExpressionStatement[0,75]
    expression: CallExpression[0,75]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: CallExpression[12,42]
        callee: MemberExpression[12,40]
          object: CallExpression[12,35]
            callee: MemberExpression[12,23]
              object: Identifier[12,18] name="Object"
              property: Identifier[19,23] name="keys"
            arguments: ObjectExpression[29,34]
              properties: Property[30,33] kind="init"
                key: Identifier[30,31] name="a"
                value: Literal[32,33] value=1 raw="1"
          property: Identifier[36,40] name="join"
      arguments[1]: MemberExpression[44,74]
        object: CallExpression[44,67]
          callee: MemberExpression[44,55]
            object: Identifier[44,50] name="Object"
            property: Identifier[51,55] name="keys"
          arguments: ObjectExpression[56,61]
            properties: Property[57,60] kind="init"
              key: Identifier[57,58] name="a"
              value: Literal[59,60] value=1 raw="1"
        property: Identifier[68,74] name="length"
```

## prints {"mode":"beautify"}: code

```
console.log(Object.keys({ a: 1 }).join(), Object.keys({ a: 1 }).length);
```

## prints {"mode":"minify"}: code

```
console.log(Object.keys({a:1}).join(),Object.keys({a:1}).length);
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"}}: code

```
console.log(Object.keys(/*c*/{a:1}).join(),Object.keys({a:1}/*d*/).length);
```

## prints {"mode":"copy"}: code

```
console.log(Object.keys(/*c*/{a:1}).join(), Object.keys({a:1}/*d*/).length)
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log("a",1);
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"all"}}: code

```
console.log(Object.keys(/*c*/{a:1}).join(),Object.keys({a:1}/*d*/).length);
```
