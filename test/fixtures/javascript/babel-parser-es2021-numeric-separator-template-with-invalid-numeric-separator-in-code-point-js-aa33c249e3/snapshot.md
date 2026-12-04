## tokenizes: tokens

```
`[0,1] invalidTemplate[1,17] `[17,18] ;[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: TemplateLiteral[0,18]
      quasis: TemplateElement[1,17] value={"raw":"abc\\u{1000_0000}","cooked":null} tail
```

## parses: errors

```
warning[1,17]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:1)
```
