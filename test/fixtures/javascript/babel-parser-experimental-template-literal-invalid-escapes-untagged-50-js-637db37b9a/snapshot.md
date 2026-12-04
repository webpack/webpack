## tokenizes: tokens

```
`[0,1] invalidTemplate[1,6] ${[6,8] num[8,9] }[9,10] template[10,15] `[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: TemplateLiteral[0,16]
      quasis[0]: TemplateElement[1,6] value={"raw":"\\u{\\\\","cooked":null}
      quasis[1]: TemplateElement[10,15] value={"raw":"right","cooked":"right"} tail
      expressions: Literal[8,9] value=0 raw="0"
```

## parses: errors

```
warning[1,6]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:1)
```
