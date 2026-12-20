## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,19]="./a${x}.js" `[19,20] )[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: ImportExpression[0,21]
      source: TemplateLiteral[7,20]
        quasis: TemplateElement[8,19] value={"raw":"./a\\${x}.js","cooked":"./a${x}.js"} tail
```

## prints {"mode":"beautify"}: code

```
import(`./a\${x}.js`);
```

## prints {"mode":"copy"}: code

```
import(`./a\${x}.js`)
```
