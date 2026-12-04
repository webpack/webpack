## tokenizes: tokens

```
name[0,1] ==/!=/===/!==[2,5] name[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: BinaryExpression[0,7] operator="==="
      left: Identifier[0,1] name="a"
      right: Identifier[6,7] name="b"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
a===b;
```
