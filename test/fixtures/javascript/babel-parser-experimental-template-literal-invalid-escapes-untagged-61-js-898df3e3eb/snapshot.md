## tokenizes: tokens

```
`[0,1] invalidTemplate[1,9] `[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: TemplateLiteral[0,10]
      quasis: TemplateElement[1,9] value={"raw":"\\u{\\u{0}","cooked":null} tail
```

## parses: errors

```
warning[1,9]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:1)
```
