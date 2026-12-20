## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,9] ${[9,11] import[12,18] ([18,19] name[19,20] )[20,21] }[22,23] template[23,24] `[24,25] )[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[0,26]
    expression: ImportExpression[0,26]
      source: TemplateLiteral[7,25]
        quasis[0]: TemplateElement[8,9] value={"raw":"a","cooked":"a"}
        quasis[1]: TemplateElement[23,24] value={"raw":"c","cooked":"c"} tail
        expressions: ImportExpression[12,21]
          source: Identifier[19,20] name="x"
```

## prints {"mode":"beautify"}: code

```
import(`a${import(x)}c`);
```

## prints {"mode":"copy"}: code

```
import(`a${ import(x) }c`)
```
