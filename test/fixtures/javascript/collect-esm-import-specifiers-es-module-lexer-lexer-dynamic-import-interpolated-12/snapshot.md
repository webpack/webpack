## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,9] ${[9,11] name[12,13] /[13,14] name[14,15] }[16,17] template[17,18] `[18,19] )[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: ImportExpression[0,20]
      source: TemplateLiteral[7,19]
        quasis[0]: TemplateElement[8,9] value={"raw":"a","cooked":"a"}
        quasis[1]: TemplateElement[17,18] value={"raw":"d","cooked":"d"} tail
        expressions: BinaryExpression[12,15] operator="/"
          left: Identifier[12,13] name="b"
          right: Identifier[14,15] name="c"
```

## prints {"mode":"beautify"}: code

```
import(`a${b / c}d`);
```

## prints {"mode":"minify"}: code

```
import(`a${b/c}d`);
```

## prints {"mode":"copy"}: code

```
import(`a${ b/c }d`)
```
