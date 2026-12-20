## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,8] ${[8,10] name[10,11] }[11,12] template[12,17] `[17,18] )[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: ImportExpression[0,19]
      source: TemplateLiteral[7,18]
        quasis[0]: TemplateElement[8,8] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[12,17] value={"raw":"/tail","cooked":"/tail"} tail
        expressions: Identifier[10,11] name="x"
```

## prints {"mode":"beautify"}: code

```
import(`${x}/tail`);
```

## prints {"mode":"copy"}: code

```
import(`${x}/tail`)
```
