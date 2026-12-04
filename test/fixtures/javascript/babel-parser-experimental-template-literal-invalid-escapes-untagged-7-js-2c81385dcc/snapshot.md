## tokenizes: tokens

```
`[0,1] template[1,5] ${[5,7] num[7,8] }[8,9] invalidTemplate[9,11] `[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: TemplateLiteral[0,12]
      quasis[0]: TemplateElement[1,5] value={"raw":"left","cooked":"left"}
      quasis[1]: TemplateElement[9,11] value={"raw":"\\1","cooked":null} tail
      expressions: Literal[7,8] value=0 raw="0"
```

## parses: errors

```
warning[9,11]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:9)
```
