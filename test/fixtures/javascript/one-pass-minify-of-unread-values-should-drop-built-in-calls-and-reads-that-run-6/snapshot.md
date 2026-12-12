## tokenizes: tokens

```
name[0,6] ([6,7] name[7,8] ([8,9] )[9,10] )[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: CallExpression[0,11]
      callee: Identifier[0,6] name="Object"
      arguments: CallExpression[7,10]
        callee: Identifier[7,8] name="f"
```

## prints {"mode":"beautify"}: code

```
Object(f());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
f();
```

## prints {"mode":"copy"}: code

```
Object(f())
```
