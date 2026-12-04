## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] invalidTemplate[8,13] `[13,14] )[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: ImportExpression[0,15]
      source: TemplateLiteral[7,14]
        quasis: TemplateElement[8,13] value={"raw":"./a\\8","cooked":null} tail
```

## parses: errors

```
warning[8,13]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:8)
```
