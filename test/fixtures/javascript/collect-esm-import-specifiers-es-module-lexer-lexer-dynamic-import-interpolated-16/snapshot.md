## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,9] `[9,10] +/-[11,12] name[13,14] )[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: ImportExpression[0,15]
      source: BinaryExpression[7,14] operator="+"
        left: TemplateLiteral[7,10]
          quasis: TemplateElement[8,9] value={"raw":"a","cooked":"a"} tail
        right: Identifier[13,14] name="b"
```

## prints {"mode":"beautify"}: code

```
import(`a` + b);
```

## prints {"mode":"minify"}: code

```
import(`a`+b);
```

## prints {"mode":"copy"}: code

```
import(`a` + b)
```
