## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,11]="a*" ${[11,13] name[13,14] }[14,15] template[15,18] `[18,19] )[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: ImportExpression[0,20]
      source: TemplateLiteral[7,19]
        quasis[0]: TemplateElement[8,11] value={"raw":"a\\*","cooked":"a*"}
        quasis[1]: TemplateElement[15,18] value={"raw":".js","cooked":".js"} tail
        expressions: Identifier[13,14] name="x"
```

## prints {"mode":"beautify"}: code

```
import(`a\*${x}.js`);
```

## prints {"mode":"copy"}: code

```
import(`a\*${x}.js`)
```

## prints {"mode":"minify"}: code

```
import(`a*${x}.js`);
```
