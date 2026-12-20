## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ([6,7] name[7,8] )[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: AssignmentExpression[0,9] operator="="
      left: Identifier[0,1] name="a"
      right: CallExpression[4,9]
        callee: Identifier[4,5] name="b"
        arguments: Identifier[7,8] name="c"
```

## prints {"mode":"beautify"}: code

```
a = b(c);
```

## prints {"mode":"minify"}: code

```
a=b(c);
```

## prints {"mode":"copy"}: code

```
a = b
(c)
```
