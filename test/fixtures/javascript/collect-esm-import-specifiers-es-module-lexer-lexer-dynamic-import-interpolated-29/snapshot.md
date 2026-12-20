## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,8] ${[8,10] name[10,11] }[11,12] template[12,12] ${[12,14] name[14,15] }[15,16] template[16,16] ${[16,18] name[18,19] }[19,20] template[20,20] ${[20,22] name[22,23] }[23,24] template[24,24] `[24,25] +/-[26,27] name[28,29] )[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExpressionStatement[0,30]
    expression: ImportExpression[0,30]
      source: BinaryExpression[7,29] operator="+"
        left: TemplateLiteral[7,25]
          quasis[0]: TemplateElement[8,8] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[12,12] value={"raw":"","cooked":""}
          quasis[2]: TemplateElement[16,16] value={"raw":"","cooked":""}
          quasis[3]: TemplateElement[20,20] value={"raw":"","cooked":""}
          quasis[4]: TemplateElement[24,24] value={"raw":"","cooked":""} tail
          expressions[0]: Identifier[10,11] name="a"
          expressions[1]: Identifier[14,15] name="b"
          expressions[2]: Identifier[18,19] name="c"
          expressions[3]: Identifier[22,23] name="d"
        right: Identifier[28,29] name="x"
```

## prints {"mode":"beautify"}: code

```
import(`${a}${b}${c}${d}` + x);
```

## prints {"mode":"minify"}: code

```
import(`${a}${b}${c}${d}`+x);
```

## prints {"mode":"copy"}: code

```
import(`${a}${b}${c}${d}` + x)
```
