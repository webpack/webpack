## tokenizes: tokens

```
`[0,1] invalidTemplate[1,5] `[5,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: TemplateLiteral[0,6]
      quasis: TemplateElement[1,5] value={"raw":"\\u0g","cooked":null} tail
```

## parses: errors

```
warning[1,5]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:1)
```
