## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,9] ${[9,11] regexp[12,18|13,16|17,18]=/x}y/g }[19,20] template[20,21] `[21,22] )[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: ImportExpression[0,23]
      source: TemplateLiteral[7,22]
        quasis[0]: TemplateElement[8,9] value={"raw":"a","cooked":"a"}
        quasis[1]: TemplateElement[20,21] value={"raw":"b","cooked":"b"} tail
        expressions: Literal[12,18] raw="/x}y/g"
```

## prints {"mode":"beautify"}: code

```
import(`a${/x}y/g}b`);
```

## prints {"mode":"copy"}: code

```
import(`a${ /x}y/g }b`)
```
