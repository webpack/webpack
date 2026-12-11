## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,12] ${[12,14] name[14,15] }[15,16] template[16,19] `[19,20] )[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: ImportExpression[0,21]
      source: TemplateLiteral[7,20]
        quasis[0]: TemplateElement[8,12] value={"raw":"./a/","cooked":"./a/"}
        quasis[1]: TemplateElement[16,19] value={"raw":".js","cooked":".js"} tail
        expressions: Identifier[14,15] name="x"
```

## prints {"mode":"beautify"}: code

```
import(`./a/${x}.js`);
```

## prints {"mode":"copy"}: code

```
import(`./a/${x}.js`)
```
