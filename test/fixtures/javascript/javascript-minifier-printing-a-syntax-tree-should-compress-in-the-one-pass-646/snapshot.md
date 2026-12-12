## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] string[3,7|4,6]="ab" .[7,8] name[8,16] ([16,17] )[17,18] ,[18,19] string[19,23|20,22]="ab" .[23,24] name[24,31] ([31,32] )[32,33] ,[33,34] `[34,35] template[35,35] ${[35,37] name[37,38] }[38,39] template[39,39] `[39,40] .[40,41] name[41,49] ([49,50] )[50,51] ][51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: ExpressionStatement[0,52]
    expression: AssignmentExpression[0,52] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,52]
        elements[0]: CallExpression[3,18]
          callee: MemberExpression[3,16]
            object: Literal[3,7] value="ab" raw="\"ab\""
            property: Identifier[8,16] name="toString"
        elements[1]: CallExpression[19,33]
          callee: MemberExpression[19,31]
            object: Literal[19,23] value="ab" raw="\"ab\""
            property: Identifier[24,31] name="valueOf"
        elements[2]: CallExpression[34,51]
          callee: MemberExpression[34,49]
            object: TemplateLiteral[34,40]
              quasis[0]: TemplateElement[35,35] value={"raw":"","cooked":""}
              quasis[1]: TemplateElement[39,39] value={"raw":"","cooked":""} tail
              expressions: Identifier[37,38] name="a"
            property: Identifier[41,49] name="toString"
```

## prints {"mode":"beautify"}: code

```
x = ["ab".toString(), "ab".valueOf(), `${a}`.toString()];
```

## prints {"mode":"minify"}: code

```
x=["ab".toString(),"ab".valueOf(),`${a}`.toString()];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=["ab","ab",`${a}`.toString()];
```

## prints {"mode":"copy"}: code

```
x=["ab".toString(),"ab".valueOf(),`${a}`.toString()]
```
