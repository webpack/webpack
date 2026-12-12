## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,9] ${[9,11] name[12,13] comment[14,21|16,19|14,16]/* }[22,23] template[23,24] `[24,25] )[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[0,26]
    expression: ImportExpression[0,26]
      source: TemplateLiteral[7,25]
        quasis[0]: TemplateElement[8,9] value={"raw":"a","cooked":"a"}
        quasis[1]: TemplateElement[23,24] value={"raw":"b","cooked":"b"} tail
        expressions: Identifier[12,13] name="x"
```

## prints {"mode":"beautify"}: code

```
import(`a${x}b`);
```

## prints {"mode":"copy"}: code

```
import(`a${ x /* } */ }b`)
```
