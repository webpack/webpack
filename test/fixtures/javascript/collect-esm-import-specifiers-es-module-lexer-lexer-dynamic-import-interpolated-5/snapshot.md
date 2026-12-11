## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,9] ${[9,11] {[12,13] name[13,14] :[14,15] num[15,16] }[16,17] }[18,19] template[19,20] `[20,21] )[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: ImportExpression[0,22]
      source: TemplateLiteral[7,21]
        quasis[0]: TemplateElement[8,9] value={"raw":"a","cooked":"a"}
        quasis[1]: TemplateElement[19,20] value={"raw":"b","cooked":"b"} tail
        expressions: ObjectExpression[12,17]
          properties: Property[13,16] kind="init"
            key: Identifier[13,14] name="y"
            value: Literal[15,16] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
import(`a${{ y: 1 }}b`);
```

## prints {"mode":"minify"}: code

```
import(`a${{y:1}}b`);
```

## prints {"mode":"copy"}: code

```
import(`a${ {y:1} }b`)
```
