## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,11] `[11,12] )[12,13] ;[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: ImportExpression[0,13]
      source: TemplateLiteral[7,12]
        quasis: TemplateElement[8,11] value={"raw":"./a","cooked":"./a"} tail
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
import(`./a`);
```
