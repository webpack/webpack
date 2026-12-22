## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] typeof[12,18] num[19,21]=1n ,[21,22] typeof[23,29] num[30,32]=0n )[32,33] ;[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ExpressionStatement[0,34]
    expression: CallExpression[0,33]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: UnaryExpression[12,21] prefix operator="typeof"
        argument: Literal[19,21] value=1n raw="1n"
      arguments[1]: UnaryExpression[23,32] prefix operator="typeof"
        argument: Literal[30,32] value=0n raw="0n"
```

## prints {"mode":"beautify"}: code

```
console.log(typeof 1n, typeof 0n);
```

## prints {"mode":"minify"}: code

```
console.log(typeof 1n,typeof 0n);
```

## prints {"mode":"minify","compress":false,"mangle":false}: code

```
console.log(typeof 1n,typeof 0n);
```

## prints {"mode":"minify","compress":{"evaluate":false},"mangle":false}: code

```
console.log(typeof 1n,typeof 0n);
```

## prints {"mode":"minify","compress":{"defaults":false,"evaluate":true},"mangle":false}: code

```
console.log("bigint","bigint");
```

## prints {"mode":"copy"}: code

```
console.log(typeof 1n, typeof 0n);

```
