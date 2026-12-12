## tokenizes: tokens

```
name[0,1] =[2,3] `[4,5] template[5,5] ${[5,7] {[8,9] }[9,10] }[11,12] template[12,12] `[12,13] ;[13,14] `[15,16] template[16,16] ${[16,18] {[19,20] }[20,21] /[22,23] num[23,24] }[25,26] template[26,26] `[26,27] ;[27,28] name[29,30] :[30,31] {[32,33] }[33,34] regexp[35,39|36,38]=/re/ end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,13] operator="="
      left: Identifier[0,1] name="x"
      right: TemplateLiteral[4,13]
        quasis[0]: TemplateElement[5,5] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[12,12] value={"raw":"","cooked":""} tail
        expressions: ObjectExpression[8,10]
  body[1]: ExpressionStatement[15,28]
    expression: TemplateLiteral[15,27]
      quasis[0]: TemplateElement[16,16] value={"raw":"","cooked":""}
      quasis[1]: TemplateElement[26,26] value={"raw":"","cooked":""} tail
      expressions: BinaryExpression[19,24] operator="/"
        left: ObjectExpression[19,21]
        right: Literal[23,24] value=2 raw="2"
  body[2]: LabeledStatement[29,34]
    label: Identifier[29,30] name="a"
    body: BlockStatement[32,34]
  body[3]: ExpressionStatement[35,39]
    expression: Literal[35,39] raw="/re/"
```

## prints {"mode":"beautify"}: code

```
x = `${{}}`;
`${{} / 2}`;
a: {}
/re/;
```

## prints {"mode":"minify"}: code

```
x=`${{}}`;`${{}/2}`;a:{}/re/;
```

## prints {"mode":"copy"}: code

```
x = `${ {} }`; `${ {} /2 }`; a: {} /re/
```
