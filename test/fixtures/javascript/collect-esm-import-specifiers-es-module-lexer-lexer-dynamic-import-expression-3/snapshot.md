## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,12] `[12,13] comment[14,24|16,24|14,16]// )[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[0,26]
    expression: ImportExpression[0,26]
      source: TemplateLiteral[7,13]
        quasis: TemplateElement[8,12] value={"raw":"asdf","cooked":"asdf"} tail
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
import(`asdf`);
```
