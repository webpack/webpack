## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] num[12,18] ,[18,19] num[20,27]=2.25e+30 )[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ExpressionStatement[0,28]
    expression: CallExpression[0,28]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: Literal[12,18] value=1.5e-7 raw="1.5e-7"
      arguments[1]: Literal[20,27] value=2.25e+30 raw="2.25e30"
```

## prints {"mode":"beautify"}: code

```
console.log(15e-8, 2.25e30);
```

## prints {"mode":"minify"}: code

```
console.log(15e-8,2.25e30);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
console.log(15e-8,2.25e30);
```

## prints {"mode":"copy"}: code

```
console.log(1.5e-7, 2.25e30)
```
