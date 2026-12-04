## tokenizes: tokens

```
name[0,1] ?.[1,3] name[3,4] ?.[4,6] [[6,7] name[7,8] ][8,9] ?.[9,11] ([11,12] name[12,13] )[13,14] ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: ChainExpression[0,14]
      expression: CallExpression[0,14] optional
        callee: MemberExpression[0,9] computed optional
          object: MemberExpression[0,4] optional
            object: Identifier[0,1] name="a"
            property: Identifier[3,4] name="b"
          property: Identifier[7,8] name="c"
        arguments: Identifier[12,13] name="d"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
a?.b?.[c]?.(d);
```
