## tokenizes: tokens

```
name[0,6] ([6,7] )[7,8] ,[8,9] new[9,12] name[13,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: SequenceExpression[0,19]
      expressions[0]: CallExpression[0,8]
        callee: Identifier[0,6] name="RegExp"
      expressions[1]: NewExpression[9,19]
        callee: Identifier[13,19] name="RegExp"
```

## prints {"mode":"beautify"}: code

```
RegExp(), new RegExp();
```

## prints {"mode":"minify"}: code

```
RegExp(),new RegExp;
```

## prints {"mode":"copy"}: code

```
RegExp(),new RegExp
```
