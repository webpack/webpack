## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,9] ${[9,11] regexp[12,16|13,14|15,16]=/x/g }[17,18] template[18,19] `[19,20] )[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: ImportExpression[0,21]
      source: TemplateLiteral[7,20]
        quasis[0]: TemplateElement[8,9] value={"raw":"a","cooked":"a"}
        quasis[1]: TemplateElement[18,19] value={"raw":"b","cooked":"b"} tail
        expressions: Literal[12,16] raw="/x/g"
```

## prints {"mode":"beautify"}: code

```
import(`a${/x/g}b`);
```

## prints {"mode":"copy"}: code

```
import(`a${ /x/g }b`)
```
