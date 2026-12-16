## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] +/-[12,13] num[13,23] ,[23,24] +/-[25,26] num[26,36] ,[36,37] +/-[38,39] num[39,49] )[49,50] ;[50,51] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: ExpressionStatement[0,51]
    expression: CallExpression[0,50]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: UnaryExpression[12,23] prefix operator="-"
        argument: Literal[13,23] value=2147483648 raw="2147483648"
      arguments[1]: UnaryExpression[25,36] prefix operator="-"
        argument: Literal[26,36] value=4294967295 raw="4294967295"
      arguments[2]: UnaryExpression[38,49] prefix operator="-"
        argument: Literal[39,49] value=2147483647 raw="2147483647"
```

## prints {"mode":"beautify"}: code

```
console.log(-2147483648, -4294967295, -2147483647);
```

## prints {"mode":"minify"}: code

```
console.log(-0x80000000,-0xffffffff,-0x7fffffff);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(-0x80000000,-0xffffffff,-0x7fffffff);
```

## prints {"mode":"copy"}: code

```
console.log(-2147483648, -4294967295, -2147483647);

```
