## tokenizes: tokens

```
name[0,1] ([1,2] )[2,3] end=3
```

## parses: tree

```
Program[0,3] sourceType="module"
  body: ExpressionStatement[0,3]
    expression: CallExpression[0,3]
      callee: Identifier[0,1] name="f"
```

## prints {"mode":"beautify"}: code

```
f();
```

## prints {"mode":"minify","wrap":"W"}: code

```
(function(exports){f()})(typeof W=="undefined"?W={}:W);
```

## prints {"mode":"copy"}: code

```
f()
```
