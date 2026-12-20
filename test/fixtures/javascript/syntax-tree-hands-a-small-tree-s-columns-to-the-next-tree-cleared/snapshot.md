## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,7] :[7,8] [[9,10] name[10,11] ,[11,12] name[13,14] ][14,15] ,[15,16] [[17,18] name[18,19] ][19,20] :[20,21] `[22,23] template[23,24] ${[24,26] name[26,27] }[27,28] template[28,28] `[28,29] }[30,31] ;[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ExpressionStatement[0,32]
    expression: AssignmentExpression[0,31] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,31]
        properties[0]: Property[6,15] kind="init"
          key: Identifier[6,7] name="a"
          value: ArrayExpression[9,15]
            elements[0]: Identifier[10,11] name="b"
            elements[1]: Identifier[13,14] name="c"
        properties[1]: Property[17,29] computed kind="init"
          key: Identifier[18,19] name="d"
          value: TemplateLiteral[22,29]
            quasis[0]: TemplateElement[23,24] value={"raw":"e","cooked":"e"}
            quasis[1]: TemplateElement[28,28] value={"raw":"","cooked":""} tail
            expressions: Identifier[26,27] name="f"
```

## prints {"mode":"beautify"}: code

```
x = { a: [b, c], [d]: `e${f}` };
```

## prints {"mode":"minify"}: code

```
x={a:[b,c],[d]:`e${f}`};
```
