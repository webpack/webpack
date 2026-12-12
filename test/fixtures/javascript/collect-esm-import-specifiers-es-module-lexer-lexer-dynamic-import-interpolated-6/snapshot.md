## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,9] ${[9,11] `[12,13] template[13,14] ${[14,16] name[16,17] }[17,18] template[18,18] `[18,19] }[20,21] template[21,22] `[22,23] )[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[0,24]
    expression: ImportExpression[0,24]
      source: TemplateLiteral[7,23]
        quasis[0]: TemplateElement[8,9] value={"raw":"a","cooked":"a"}
        quasis[1]: TemplateElement[21,22] value={"raw":"b","cooked":"b"} tail
        expressions: TemplateLiteral[12,19]
          quasis[0]: TemplateElement[13,14] value={"raw":"n","cooked":"n"}
          quasis[1]: TemplateElement[18,18] value={"raw":"","cooked":""} tail
          expressions: Identifier[16,17] name="z"
```

## prints {"mode":"beautify"}: code

```
import(`a${`n${z}`}b`);
```

## prints {"mode":"copy"}: code

```
import(`a${ `n${z}` }b`)
```
