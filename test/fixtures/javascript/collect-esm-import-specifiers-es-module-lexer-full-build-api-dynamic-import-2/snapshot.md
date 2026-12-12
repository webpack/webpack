## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,18] ${[18,20] name[20,26] }[26,27] template[27,30] `[30,31] )[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ExpressionStatement[0,32]
    expression: ImportExpression[0,32]
      source: TemplateLiteral[7,31]
        quasis[0]: TemplateElement[8,18] value={"raw":"./locales/","cooked":"./locales/"}
        quasis[1]: TemplateElement[27,30] value={"raw":".js","cooked":".js"} tail
        expressions: Identifier[20,26] name="locale"
```

## prints {"mode":"beautify"}: code

```
import(`./locales/${locale}.js`);
```

## prints {"mode":"copy"}: code

```
import(`./locales/${locale}.js`)
```
