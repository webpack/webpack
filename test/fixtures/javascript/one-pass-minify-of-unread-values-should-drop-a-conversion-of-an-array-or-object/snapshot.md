## tokenizes: tokens

```
+/-[0,1] [[1,2] ][2,3] ,[3,4] +/-[4,5] {[5,6] }[6,7] ,[7,8] string[8,10|9,9]="" +/-[10,11] {[11,12] }[12,13] ,[13,14] ([14,15] {[15,16] }[16,17] +/-[17,18] num[18,19] )[19,20] ,[20,21] num[21,22] +/-[22,23] [[23,24] ][24,25] ,[25,26] `[26,27] template[27,27] ${[27,29] [[29,30] ][30,31] }[31,32] template[32,32] `[32,33] ,[33,34] +/-[34,35] {[35,36] name[36,39] :[39,40] num[40,41] }[41,42] ,[42,43] +/-[43,44] [[44,45] num[45,46] ,[46,47] [[47,48] num[48,49] ][49,50] ,[50,51] {[51,52] }[52,53] ][53,54] ,[54,55] string[55,57|56,56]="" ==/!=/===/!==[57,59] {[59,60] }[60,61] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body: ExpressionStatement[0,61]
    expression: SequenceExpression[0,61]
      expressions[0]: UnaryExpression[0,3] prefix operator="+"
        argument: ArrayExpression[1,3]
      expressions[1]: UnaryExpression[4,7] prefix operator="-"
        argument: ObjectExpression[5,7]
      expressions[2]: BinaryExpression[8,13] operator="+"
        left: Literal[8,10] raw="\"\""
        right: ObjectExpression[11,13]
      expressions[3]: BinaryExpression[15,19] operator="+"
        left: ObjectExpression[15,17]
        right: Literal[18,19] value=1 raw="1"
      expressions[4]: BinaryExpression[21,25] operator="-"
        left: Literal[21,22] value=0 raw="0"
        right: ArrayExpression[23,25]
      expressions[5]: TemplateLiteral[26,33]
        quasis[0]: TemplateElement[27,27] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[32,32] value={"raw":"","cooked":""} tail
        expressions: ArrayExpression[29,31]
      expressions[6]: UnaryExpression[34,42] prefix operator="+"
        argument: ObjectExpression[35,42]
          properties: Property[36,41] kind="init"
            key: Identifier[36,39] name="foo"
            value: Literal[40,41] value=0 raw="0"
      expressions[7]: UnaryExpression[43,54] prefix operator="+"
        argument: ArrayExpression[44,54]
          elements[0]: Literal[45,46] value=1 raw="1"
          elements[1]: ArrayExpression[47,50]
            elements: Literal[48,49] value=2 raw="2"
          elements[2]: ObjectExpression[51,53]
      expressions[8]: BinaryExpression[55,61] operator="=="
        left: Literal[55,57] raw="\"\""
        right: ObjectExpression[59,61]
```

## prints {"mode":"beautify"}: code

```
+[],
-{},
"" + {},
{} + 1,
0 - [],
`${[]}`,
+{ foo: 0 },
+[1, [2], {}],
"" == {};
```

## prints {"mode":"minify"}: code

```
+[],-{},""+{},{}+1,0-[],`${[]}`,+{foo:0},+[1,[2],{}],""=={};
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
({})=="";
```

## prints {"mode":"copy"}: code

```
+[],-{},""+{},({}+1),0-[],`${[]}`,+{foo:0},+[1,[2],{}],""=={}
```
