## tokenizes: tokens

```
name[0,4] .[4,5] name[5,8] ([8,9] ...[9,12] [[12,13] name[13,14] ][14,15] )[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: CallExpression[0,16]
      callee: MemberExpression[0,8]
        object: Identifier[0,4] name="Math"
        property: Identifier[5,8] name="sin"
      arguments: SpreadElement[9,15]
        argument: ArrayExpression[12,15]
          elements: Identifier[13,14] name="a"
```

## prints {"mode":"beautify"}: code

```
Math.sin(...[ a ]);
```

## prints {"mode":"minify"}: code

```
Math.sin(...[a]);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Math.sin(a);
```
