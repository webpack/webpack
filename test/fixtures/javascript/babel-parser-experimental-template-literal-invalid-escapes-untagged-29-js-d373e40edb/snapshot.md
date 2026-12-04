## tokenizes: tokens

```
`[0,1] invalidTemplate[1,7] `[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: TemplateLiteral[0,8]
      quasis: TemplateElement[1,7] value={"raw":"\\u000g","cooked":null} tail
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
