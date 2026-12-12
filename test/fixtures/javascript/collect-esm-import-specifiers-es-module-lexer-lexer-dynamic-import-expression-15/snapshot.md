## tokenizes: tokens

```
import[0,6] ([6,7] name[7,8] ,[8,9] `[10,11] template[11,15] `[15,16] )[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: ImportExpression[0,17]
      source: Identifier[7,8] name="x"
      options: TemplateLiteral[10,16]
        quasis: TemplateElement[11,15] value={"raw":"tmpl","cooked":"tmpl"} tail
```

## prints {"mode":"beautify"}: code

```
import(x, `tmpl`);
```

## prints {"mode":"minify"}: code

```
import(x,`tmpl`);
```

## prints {"mode":"copy"}: code

```
import(x, `tmpl`)
```
