## tokenizes: tokens

```
`[0,1] invalidTemplate[1,11] `[11,12] name[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body[0]: ExpressionStatement[0,12]
    expression: TemplateLiteral[0,12]
      quasis: TemplateElement[1,11] value={"raw":"\\xg\n\n\n \\`","cooked":null} tail
  body[1]: ExpressionStatement[13,14]
    expression: Identifier[13,14] name="x"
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
