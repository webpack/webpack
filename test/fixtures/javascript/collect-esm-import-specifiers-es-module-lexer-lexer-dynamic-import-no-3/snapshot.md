## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,14] `[14,15] )[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: ImportExpression[0,16]
      source: TemplateLiteral[7,15]
        quasis: TemplateElement[8,14] value={"raw":"./x.js","cooked":"./x.js"} tail
```

## prints {"mode":"beautify"}: code

```
import(`./x.js`);
```

## prints {"mode":"copy"}: code

```
import(`./x.js`)
```
