## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,9] ${[9,11] name[12,13] [[13,14] string[14,18|15,17]="/}" ][18,19] }[20,21] template[21,22] `[22,23] )[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[0,24]
    expression: ImportExpression[0,24]
      source: TemplateLiteral[7,23]
        quasis[0]: TemplateElement[8,9] value={"raw":"a","cooked":"a"}
        quasis[1]: TemplateElement[21,22] value={"raw":"b","cooked":"b"} tail
        expressions: MemberExpression[12,19] computed
          object: Identifier[12,13] name="x"
          property: Literal[14,18] value="/}" raw="'/}'"
```

## prints {"mode":"beautify"}: code

```
import(`a${x["/}"]}b`);
```

## prints {"mode":"copy"}: code

```
import(`a${ x['/}'] }b`)
```
