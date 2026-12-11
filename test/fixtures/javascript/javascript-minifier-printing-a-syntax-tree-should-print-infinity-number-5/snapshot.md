## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] delete[12,18] name[19,25] .[25,26] name[26,43] ,[43,44] name[45,51] .[51,52] name[52,69] )[69,70] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body: ExpressionStatement[0,70]
    expression: CallExpression[0,70]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: UnaryExpression[12,43] prefix operator="delete"
        argument: MemberExpression[19,43]
          object: Identifier[19,25] name="Number"
          property: Identifier[26,43] name="POSITIVE_INFINITY"
      arguments[1]: MemberExpression[45,69]
        object: Identifier[45,51] name="Number"
        property: Identifier[52,69] name="POSITIVE_INFINITY"
```

## prints {"mode":"beautify"}: code

```
console.log(delete Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY);
```

## prints {"mode":"minify"}: code

```
console.log(delete Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
console.log(delete Number.POSITIVE_INFINITY,1/0);
```

## prints {"mode":"copy"}: code

```
console.log(delete Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY)
```
