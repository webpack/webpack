## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,13]="./a\u0000" `[13,14] )[14,15] ;[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: ImportExpression[0,15]
      source: TemplateLiteral[7,14]
        quasis: TemplateElement[8,13] value={"raw":"./a\\0","cooked":"./a\u0000"} tail
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
import(`./a\0`);
```
