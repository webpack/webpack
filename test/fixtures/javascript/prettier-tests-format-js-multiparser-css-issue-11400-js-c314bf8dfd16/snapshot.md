## tokenizes: tokens

```
name[0,3] `[3,4] template[4,14] `[14,15] ;[15,16] name[17,20] `[20,21] template[21,25] ${[25,27] name[27,30] }[30,31] template[31,34] `[34,35] ;[35,36] name[37,40] `[40,41] template[41,45] ${[45,47] name[47,50] }[50,51] template[51,52] ${[52,54] name[54,57] }[57,58] template[58,61] `[61,62] ;[62,63] name[64,67] `[67,68] template[68,85] ${[85,87] name[87,90] }[90,91] template[91,93] `[93,94] ;[94,95] end=96
```

## parses: tree

```
Program[0,96] sourceType="module"
  body[0]: ExpressionStatement[0,16]
    expression: TaggedTemplateExpression[0,15]
      tag: Identifier[0,3] name="css"
      quasi: TemplateLiteral[3,15]
        quasis: TemplateElement[4,14] value={"raw":"foo:bar {}","cooked":"foo:bar {}"} tail
  body[1]: ExpressionStatement[17,36]
    expression: TaggedTemplateExpression[17,35]
      tag: Identifier[17,20] name="css"
      quasi: TemplateLiteral[20,35]
        quasis[0]: TemplateElement[21,25] value={"raw":"foo:","cooked":"foo:"}
        quasis[1]: TemplateElement[31,34] value={"raw":" {}","cooked":" {}"} tail
        expressions: Identifier[27,30] name="bar"
  body[2]: ExpressionStatement[37,63]
    expression: TaggedTemplateExpression[37,62]
      tag: Identifier[37,40] name="css"
      quasi: TemplateLiteral[40,62]
        quasis[0]: TemplateElement[41,45] value={"raw":"foo:","cooked":"foo:"}
        quasis[1]: TemplateElement[51,52] value={"raw":":","cooked":":"}
        quasis[2]: TemplateElement[58,61] value={"raw":" {}","cooked":" {}"} tail
        expressions[0]: Identifier[47,50] name="bar"
        expressions[1]: Identifier[54,57] name="baz"
  body[3]: ExpressionStatement[64,95]
    expression: TaggedTemplateExpression[64,94]
      tag: Identifier[64,67] name="css"
      quasi: TemplateLiteral[67,94]
        quasis[0]: TemplateElement[68,85] value={"raw":"foo:bar { color: ","cooked":"foo:bar { color: "}
        quasis[1]: TemplateElement[91,93] value={"raw":" }","cooked":" }"} tail
        expressions: Identifier[87,90] name="baz"
```

## prints {"mode":"beautify"}: code

```
css`foo:bar {}`;
css`foo:${bar} {}`;
css`foo:${bar}:${baz} {}`;
css`foo:bar { color: ${baz} }`;
```

## prints {"mode":"minify"}: code

```
css`foo:bar {}`;css`foo:${bar} {}`;css`foo:${bar}:${baz} {}`;css`foo:bar { color: ${baz} }`;
```

## prints {"mode":"copy"}: code

```
css`foo:bar {}`;
css`foo:${bar} {}`;
css`foo:${bar}:${baz} {}`;
css`foo:bar { color: ${baz} }`;

```
