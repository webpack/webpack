## tokenizes: tokens

```
`[0,1] invalidTemplate[1,11] `[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: TemplateLiteral[0,12]
      quasis: TemplateElement[1,11] value={"raw":"\\u{110000}","cooked":null} tail
```

## parses: errors

```
warning[1,11]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:1)
```
