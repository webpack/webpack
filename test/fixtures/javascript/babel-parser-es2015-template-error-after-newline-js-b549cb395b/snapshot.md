## tokenizes: tokens

```
`[0,1] invalidTemplate[1,12] `[12,13] ;[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: TemplateLiteral[0,13]
      quasis: TemplateElement[1,12] value={"raw":"\n\\u{12_34}\n","cooked":null} tail
```

## parses: errors

```
warning[1,12]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:1)
```
