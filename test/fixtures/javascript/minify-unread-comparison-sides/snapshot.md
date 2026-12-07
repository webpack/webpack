## tokenizes: tokens

```
name[0,1] ==/!=/===/!==[1,3] `[3,4] template[4,5] ${[5,7] name[7,8] }[8,9] template[9,9] `[9,10] ;[10,11] `[12,13] template[13,14] ${[14,16] name[16,17] }[17,18] template[18,18] `[18,19] ==/!=/===/!==[19,22] name[22,23] ;[23,24] name[25,26] ==/!=/===/!==[26,28] string[28,31|29,30]="x" +/-[31,32] name[32,33] ;[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body[0]: ExpressionStatement[0,11]
    expression: BinaryExpression[0,10] operator="=="
      left: Identifier[0,1] name="a"
      right: TemplateLiteral[3,10]
        quasis[0]: TemplateElement[4,5] value={"raw":"x","cooked":"x"}
        quasis[1]: TemplateElement[9,9] value={"raw":"","cooked":""} tail
        expressions: Identifier[7,8] name="a"
  body[1]: ExpressionStatement[12,24]
    expression: BinaryExpression[12,23] operator="!=="
      left: TemplateLiteral[12,19]
        quasis[0]: TemplateElement[13,14] value={"raw":"x","cooked":"x"}
        quasis[1]: TemplateElement[18,18] value={"raw":"","cooked":""} tail
        expressions: Identifier[16,17] name="a"
      right: Identifier[22,23] name="a"
  body[2]: ExpressionStatement[25,34]
    expression: BinaryExpression[25,33] operator="=="
      left: Identifier[25,26] name="a"
      right: BinaryExpression[28,33] operator="+"
        left: Literal[28,31] value="x" raw="\"x\""
        right: Identifier[32,33] name="a"
```

## prints {"mode":"minify"}: code

```
a==`x${a}`;`x${a}`!==a;a=="x"+a;
```
