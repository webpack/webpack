## tokenizes: tokens

```
{[0,1] }[1,2] regexp[3,16|4,15]=/import('m')/ .[16,17] name[17,21] ([21,22] name[22,23] )[23,24] ;[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body[0]: BlockStatement[0,2]
  body[1]: ExpressionStatement[3,25]
    expression: CallExpression[3,24]
      callee: MemberExpression[3,21]
        object: Literal[3,16] raw="/import('m')/"
        property: Identifier[17,21] name="test"
      arguments: Identifier[22,23] name="x"
```

## prints {"mode":"beautify"}: code

```
{}
/import('m')/.test(x);
```

## prints {"mode":"minify"}: code

```
{}/import('m')/.test(x);
```
