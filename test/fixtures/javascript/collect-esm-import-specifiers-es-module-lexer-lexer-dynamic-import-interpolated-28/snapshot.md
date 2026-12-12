## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,8] ${[8,10] name[10,11] }[11,12] template[12,13] `[13,14] )[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: ImportExpression[0,15]
      source: TemplateLiteral[7,14]
        quasis[0]: TemplateElement[8,8] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[12,13] value={"raw":"*","cooked":"*"} tail
        expressions: Identifier[10,11] name="x"
```

## prints {"mode":"beautify"}: code

```
import(`${x}*`);
```

## prints {"mode":"copy"}: code

```
import(`${x}*`)
```
