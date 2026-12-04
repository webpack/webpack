## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,10] ${[10,12] name[12,13] }[13,14] template[14,14] `[14,15] )[15,16] ;[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: ImportExpression[0,16]
      source: TemplateLiteral[7,15]
        quasis[0]: TemplateElement[8,10] value={"raw":"./","cooked":"./"}
        quasis[1]: TemplateElement[14,14] value={"raw":"","cooked":""} tail
        expressions: Identifier[12,13] name="a"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
import(`./${a}`);
```
