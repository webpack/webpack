## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,16]="./a\nb\nc" `[16,17] )[17,18] ;[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: ImportExpression[0,18]
      source: TemplateLiteral[7,17]
        quasis: TemplateElement[8,16] value={"raw":"./a\nb\nc","cooked":"./a\nb\nc"} tail
```

## prints {"mode":"beautify"}: code

```
import(`./a
b
c`);
```

## prints {"mode":"copy"}: code

```
import(`./a\r
b\rc`);
```

## prints {"mode":"minify"}: code

```
import(`./a\nb\nc`);
```
