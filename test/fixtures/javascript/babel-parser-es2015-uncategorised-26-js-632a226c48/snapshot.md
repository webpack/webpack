## tokenizes: tokens

```
`[0,1] template[1,6] ${[6,8] {[8,9] name[9,10] :[10,11] {[12,13] name[13,14] :[14,15] num[16,18] }[18,19] }[19,20] }[20,21] template[21,24] ${[24,26] `[26,27] template[27,33] ${[33,35] function[35,43] ([43,44] )[44,45] {[45,46] return[46,52] num[53,54] ;[54,55] }[55,56] }[56,57] template[57,64] `[64,65] }[65,66] template[66,69] `[69,70] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body: ExpressionStatement[0,70]
    expression: TemplateLiteral[0,70]
      quasis[0]: TemplateElement[1,6] value={"raw":"outer","cooked":"outer"}
      quasis[1]: TemplateElement[21,24] value={"raw":"bar","cooked":"bar"}
      quasis[2]: TemplateElement[66,69] value={"raw":"end","cooked":"end"} tail
      expressions[0]: ObjectExpression[8,20]
        properties: Property[9,19] kind="init"
          key: Identifier[9,10] name="x"
          value: ObjectExpression[12,19]
            properties: Property[13,18] kind="init"
              key: Identifier[13,14] name="y"
              value: Literal[16,18] value=10 raw="10"
      expressions[1]: TemplateLiteral[26,65]
        quasis[0]: TemplateElement[27,33] value={"raw":"nested","cooked":"nested"}
        quasis[1]: TemplateElement[57,64] value={"raw":"endnest","cooked":"endnest"} tail
        expressions: FunctionExpression[35,56]
          body: BlockStatement[45,56]
            body: ReturnStatement[46,55]
              argument: Literal[53,54] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
`outer${{ x: { y: 10 } }}bar${`nested${function () {
  return 1;
}}endnest`}end`;
```

## prints {"mode":"minify"}: code

```
`outer${{x:{y:10}}}bar${`nested${function(){return 1}}endnest`}end`;
```

## prints {"mode":"copy"}: code

```
`outer${{x: {y: 10}}}bar${`nested${function(){return 1;}}endnest`}end`
```
