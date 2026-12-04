## tokenizes: tokens

```
`[0,1] invalidTemplate[1,3] `[3,4] ;[4,5] `[6,7] invalidTemplate[7,9] ${[9,11] name[11,12] }[12,13] invalidTemplate[13,15] ${[15,17] name[17,18] }[18,19] invalidTemplate[19,21] `[21,22] ;[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body[0]: ExpressionStatement[0,5]
    expression: TemplateLiteral[0,4]
      quasis: TemplateElement[1,3] value={"raw":"\\1","cooked":null} tail
  body[1]: ExpressionStatement[6,23]
    expression: TemplateLiteral[6,22]
      quasis[0]: TemplateElement[7,9] value={"raw":"\\1","cooked":null}
      quasis[1]: TemplateElement[13,15] value={"raw":"\\2","cooked":null}
      quasis[2]: TemplateElement[19,21] value={"raw":"\\3","cooked":null} tail
      expressions[0]: Identifier[11,12] name="x"
      expressions[1]: Identifier[17,18] name="y"
```

## parses: errors

```
warning[1,3]:invalid-escape-sequence-template warning[7,9]:invalid-escape-sequence-template warning[13,15]:invalid-escape-sequence-template warning[19,21]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:1)
```
