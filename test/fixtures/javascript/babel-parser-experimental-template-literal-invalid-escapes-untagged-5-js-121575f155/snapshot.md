## tokenizes: tokens

```
`[0,1] invalidTemplate[1,3] `[3,4] end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: TemplateLiteral[0,4]
      quasis: TemplateElement[1,3] value={"raw":"\\1","cooked":null} tail
```

## parses: errors

```
warning[1,3]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:1)
```
