## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] invalidTemplate[8,14] `[14,15] )[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: ImportExpression[0,16]
      source: TemplateLiteral[7,15]
        quasis: TemplateElement[8,14] value={"raw":"./a\\01","cooked":null} tail
```

## parses: errors

```
warning[8,14]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:8)
```
