## tokenizes: tokens

```
name[0,1] ([1,2] )[2,3] ([4,5] name[5,6] )[6,7] ([7,8] )[8,9] [[10,11] name[11,12] ][12,13] name[14,15] `[15,16] template[16,17] `[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body[0]: ExpressionStatement[0,13]
    expression: MemberExpression[0,13] computed
      object: CallExpression[0,9]
        callee: CallExpression[0,7]
          callee: CallExpression[0,3]
            callee: Identifier[0,1] name="a"
          arguments: Identifier[5,6] name="b"
      property: Identifier[11,12] name="c"
  body[1]: ExpressionStatement[14,18]
    expression: TaggedTemplateExpression[14,18]
      tag: Identifier[14,15] name="d"
      quasi: TemplateLiteral[15,18]
        quasis: TemplateElement[16,17] value={"raw":"x","cooked":"x"} tail
```

## prints {"mode":"beautify"}: code

```
a()(b)()[c];
d`x`;
```

## prints {"mode":"minify"}: code

```
a()(b)()[c];d`x`;
```

## prints {"mode":"minify","format":{"semicolons":false}}: code

```
a()(b)()[c]
d`x`

```

## prints {"mode":"copy"}: code

```
a()
(b)()
[c]
d`x`
```
