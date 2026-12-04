## tokenizes: tokens

```
`[0,1] template[1,5] ${[5,7] num[7,8] }[8,9] invalidTemplate[9,15] `[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: TemplateLiteral[0,16]
      quasis[0]: TemplateElement[1,5] value={"raw":"left","cooked":"left"}
      quasis[1]: TemplateElement[9,15] value={"raw":"\\u000g","cooked":null} tail
      expressions: Literal[7,8] value=0 raw="0"
```

## parses: errors

```
warning[9,15]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:9)
```
