## tokenizes: tokens

```
`[0,1] invalidTemplate[1,7] ${[7,9] num[9,10] }[10,11] template[11,16] `[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: TemplateLiteral[0,17]
      quasis[0]: TemplateElement[1,7] value={"raw":"\\u{-0}","cooked":null}
      quasis[1]: TemplateElement[11,16] value={"raw":"right","cooked":"right"} tail
      expressions: Literal[9,10] value=0 raw="0"
```

## parses: errors

```
warning[1,7]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:1)
```
