## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,12] ${[12,14] name[14,15] }[15,16] template[16,17] ${[17,19] name[19,20] }[20,21] template[21,24] `[24,25] )[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[0,26]
    expression: ImportExpression[0,26]
      source: TemplateLiteral[7,25]
        quasis[0]: TemplateElement[8,12] value={"raw":"./p/","cooked":"./p/"}
        quasis[1]: TemplateElement[16,17] value={"raw":"/","cooked":"/"}
        quasis[2]: TemplateElement[21,24] value={"raw":".js","cooked":".js"} tail
        expressions[0]: Identifier[14,15] name="x"
        expressions[1]: Identifier[19,20] name="y"
```

## prints {"mode":"beautify"}: code

```
import(`./p/${x}/${y}.js`);
```

## prints {"mode":"copy"}: code

```
import(`./p/${x}/${y}.js`)
```
