## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,16] `[16,17] )[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: ImportExpression[0,18]
      source: TemplateLiteral[7,17]
        quasis: TemplateElement[8,16] value={"raw":"./a\nb.js","cooked":"./a\nb.js"} tail
```

## prints {"mode":"beautify"}: code

```
import(`./a
b.js`);
```

## prints {"mode":"copy"}: code

```
import(`./a
b.js`)
```

## prints {"mode":"minify"}: code

```
import(`./a\nb.js`);
```
