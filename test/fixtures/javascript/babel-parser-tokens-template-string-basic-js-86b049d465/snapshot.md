## tokenizes: tokens

```
`[0,1] template[1,7] ${[7,9] name[9,10] }[10,11] template[11,17] ${[17,19] name[19,20] }[20,21] template[21,26] `[26,27] ;[27,28] `[29,30] template[30,31] `[31,32] ;[32,33] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body[0]: ExpressionStatement[0,28]
    expression: TemplateLiteral[0,27]
      quasis[0]: TemplateElement[1,7] value={"raw":"before","cooked":"before"}
      quasis[1]: TemplateElement[11,17] value={"raw":"middle","cooked":"middle"}
      quasis[2]: TemplateElement[21,26] value={"raw":"after","cooked":"after"} tail
      expressions[0]: Identifier[9,10] name="x"
      expressions[1]: Identifier[19,20] name="y"
  body[1]: ExpressionStatement[29,33]
    expression: TemplateLiteral[29,32]
      quasis: TemplateElement[30,31] value={"raw":"x","cooked":"x"} tail
```

## prints {"mode":"beautify"}: code

```
`before${x}middle${y}after`;
`x`;
```

## prints {"mode":"minify"}: code

```
`before${x}middle${y}after`;`x`;
```

## prints {"mode":"copy"}: code

```
`before${x}middle${y}after`;
`x`;

```
