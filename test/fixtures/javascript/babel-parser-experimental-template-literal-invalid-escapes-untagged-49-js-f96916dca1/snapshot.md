## tokenizes: tokens

```
`[0,1] invalidTemplate[1,6] `[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: TemplateLiteral[0,7]
      quasis: TemplateElement[1,6] value={"raw":"\\u{\\\\","cooked":null} tail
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
