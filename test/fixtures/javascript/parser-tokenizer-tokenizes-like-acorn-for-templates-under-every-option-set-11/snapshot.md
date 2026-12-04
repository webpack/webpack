## tokenizes: tokens

```
`[0,1] invalidTemplate[1,4] ${[4,6] name[6,7] }[7,8] invalidTemplate[8,11] `[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: TemplateLiteral[0,12]
      quasis[0]: TemplateElement[1,4] value={"raw":"\\xg","cooked":null}
      quasis[1]: TemplateElement[8,11] value={"raw":"\\uZ","cooked":null} tail
      expressions: Identifier[6,7] name="a"
```

## parses: errors

```
warning[1,4]:invalid-escape-sequence-template warning[8,11]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:1)
```
