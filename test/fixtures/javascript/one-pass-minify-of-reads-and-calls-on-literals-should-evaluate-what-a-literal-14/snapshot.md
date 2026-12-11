## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] void[12,16] num[17,18] ,[18,19] void[19,23] num[24,25] ,[25,26] void[26,30] num[31,32] )[32,33] ;[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: ExpressionStatement[0,34]
    expression: CallExpression[0,33]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: UnaryExpression[12,18] prefix operator="void"
        argument: Literal[17,18] value=0 raw="0"
      arguments[1]: UnaryExpression[19,25] prefix operator="void"
        argument: Literal[24,25] value=0 raw="0"
      arguments[2]: UnaryExpression[26,32] prefix operator="void"
        argument: Literal[31,32] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
console.log(void 0, void 0, void 0);
```

## prints {"mode":"minify"}: code

```
console.log(void 0,void 0,void 0);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(void 0,void 0,void 0);
```

## prints {"mode":"copy"}: code

```
console.log(void 0,void 0,void 0);
```
