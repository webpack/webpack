## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,9] ${[9,11] name[12,15] [[15,16] string[16,19|17,18]="}" ][19,20] }[21,22] template[22,23] `[23,24] )[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExpressionStatement[0,25]
    expression: ImportExpression[0,25]
      source: TemplateLiteral[7,24]
        quasis[0]: TemplateElement[8,9] value={"raw":"a","cooked":"a"}
        quasis[1]: TemplateElement[22,23] value={"raw":"b","cooked":"b"} tail
        expressions: MemberExpression[12,20] computed
          object: Identifier[12,15] name="obj"
          property: Literal[16,19] value="}" raw="'}'"
```

## prints {"mode":"beautify"}: code

```
import(`a${obj["}"]}b`);
```

## prints {"mode":"copy"}: code

```
import(`a${ obj['}'] }b`)
```
