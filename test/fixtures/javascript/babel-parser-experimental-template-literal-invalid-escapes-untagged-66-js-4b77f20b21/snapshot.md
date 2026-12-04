## tokenizes: tokens

```
`[0,1] invalidTemplate[1,11] ${[11,13] num[13,14] }[14,15] template[15,20] `[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: TemplateLiteral[0,21]
      quasis[0]: TemplateElement[1,11] value={"raw":"\\u{110000}","cooked":null}
      quasis[1]: TemplateElement[15,20] value={"raw":"right","cooked":"right"} tail
      expressions: Literal[13,14] value=0 raw="0"
```

## parses: errors

```
warning[1,11]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:1)
```
