## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,12]="a\nb" ${[12,14] name[14,15] }[15,16] template[16,16] `[16,17] )[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: ImportExpression[0,18]
      source: TemplateLiteral[7,17]
        quasis[0]: TemplateElement[8,12] value={"raw":"a\nb","cooked":"a\nb"}
        quasis[1]: TemplateElement[16,16] value={"raw":"","cooked":""} tail
        expressions: Identifier[14,15] name="x"
```

## prints {"mode":"beautify"}: code

```
import(`a
b${x}`);
```

## prints {"mode":"copy"}: code

```
import(`a\r
b${x}`)
```

## prints {"mode":"minify"}: code

```
import(`a\nb${x}`);
```
