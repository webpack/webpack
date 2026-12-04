## tokenizes: tokens

```
`[0,1] invalidTemplate[1,6] `[6,7] ;[7,8] `[9,10] invalidTemplate[10,15] ${[15,17] name[17,18] }[18,19] invalidTemplate[19,24] ${[24,26] name[26,27] }[27,28] invalidTemplate[28,33] `[33,34] ;[34,35] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body[0]: ExpressionStatement[0,8]
    expression: TemplateLiteral[0,7]
      quasis: TemplateElement[1,6] value={"raw":"\\u{g}","cooked":null} tail
  body[1]: ExpressionStatement[9,35]
    expression: TemplateLiteral[9,34]
      quasis[0]: TemplateElement[10,15] value={"raw":"\\u{g}","cooked":null}
      quasis[1]: TemplateElement[19,24] value={"raw":"\\u{g}","cooked":null}
      quasis[2]: TemplateElement[28,33] value={"raw":"\\u{g}","cooked":null} tail
      expressions[0]: Identifier[17,18] name="x"
      expressions[1]: Identifier[26,27] name="y"
```

## parses: errors

```
warning[1,6]:invalid-escape-sequence-template warning[10,15]:invalid-escape-sequence-template warning[19,24]:invalid-escape-sequence-template warning[28,33]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:1)
```
