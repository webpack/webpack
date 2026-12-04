## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] invalidTemplate[8,15] `[15,16] )[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: ImportExpression[0,17]
      source: TemplateLiteral[7,16]
        quasis: TemplateElement[8,15] value={"raw":"./a\\xZZ","cooked":null} tail
```

## parses: errors

```
warning[8,15]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:8)
```
