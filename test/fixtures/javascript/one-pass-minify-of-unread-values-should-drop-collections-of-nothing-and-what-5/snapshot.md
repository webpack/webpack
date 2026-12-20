## tokenizes: tokens

```
name[0,7] ([7,8] name[8,11] )[11,12] ,[12,13] new[13,16] name[17,24] ([24,25] name[25,26] ([26,27] )[27,28] )[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ExpressionStatement[0,29]
    expression: SequenceExpression[0,29]
      expressions[0]: CallExpression[0,12]
        callee: Identifier[0,7] name="Boolean"
        arguments: Identifier[8,11] name="obj"
      expressions[1]: NewExpression[13,29]
        callee: Identifier[17,24] name="Boolean"
        arguments: CallExpression[25,28]
          callee: Identifier[25,26] name="f"
```

## prints {"mode":"beautify"}: code

```
Boolean(obj), new Boolean(f());
```

## prints {"mode":"minify"}: code

```
Boolean(obj),new Boolean(f());
```

## prints {"mode":"minify","compress":{"builtinsEcma":2015},"mangle":false}: code

```
obj,f();
```

## prints {"mode":"copy"}: code

```
Boolean(obj),new Boolean(f())
```
