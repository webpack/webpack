## tokenizes: tokens

```
import[0,6] ([6,7] `[8,9] template[9,13] ${[13,15] name[15,16] }[16,17] template[17,20] `[20,21] )[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: ImportExpression[0,23]
      source: TemplateLiteral[8,21]
        quasis[0]: TemplateElement[9,13] value={"raw":"./a/","cooked":"./a/"}
        quasis[1]: TemplateElement[17,20] value={"raw":".js","cooked":".js"} tail
        expressions: Identifier[15,16] name="x"
```

## prints {"mode":"beautify"}: code

```
import(`./a/${x}.js`);
```

## prints {"mode":"copy"}: code

```
import(	`./a/${x}.js`
)
```
