## tokenizes: tokens

```
new[0,3] name[4,7] ([7,8] null[8,12] ,[12,13] name[13,14] ([14,15] )[15,16] )[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: NewExpression[0,17]
      callee: Identifier[4,7] name="Set"
      arguments[0]: Literal[8,12] raw="null"
      arguments[1]: CallExpression[13,16]
        callee: Identifier[13,14] name="f"
```

## prints {"mode":"beautify"}: code

```
new Set(null, f());
```

## prints {"mode":"minify"}: code

```
new Set(null,f());
```

## prints {"mode":"minify","compress":{"builtinsEcma":2015},"mangle":false}: code

```
f();
```

## prints {"mode":"copy"}: code

```
new Set(null,f())
```
