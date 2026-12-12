## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] name[3,7] .[7,8] name[8,11] ([11,12] +/-[12,13] ([13,14] num[14,15] +/-[15,16] num[16,17] )[17,18] )[18,19] ,[19,20] `[20,21] template[21,23] `[23,24] .[24,25] name[25,31] ([31,32] `[32,33] template[33,34] `[34,35] )[35,36] ,[36,37] `[37,38] template[38,39] ${[39,41] num[41,42] }[42,43] template[43,43] `[43,44] .[44,45] name[45,51] ([51,52] string[52,55|53,54]="b" )[55,56] ,[56,57] name[57,61] .[61,62] name[62,65] ([65,66] num[66,69] ,[69,70] num[70,73] )[73,74] .[74,75] name[75,76] ,[76,77] name[77,81] .[81,82] name[82,85] ([85,86] +/-[86,87] num[87,88] ,[88,89] num[89,90] )[90,91] ([91,92] )[92,93] ][93,94] end=94
```

## parses: tree

```
Program[0,94] sourceType="module"
  body: ExpressionStatement[0,94]
    expression: AssignmentExpression[0,94] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,94]
        elements[0]: CallExpression[3,19]
          callee: MemberExpression[3,11]
            object: Identifier[3,7] name="Math"
            property: Identifier[8,11] name="abs"
          arguments: UnaryExpression[12,18] prefix operator="-"
            argument: BinaryExpression[14,17] operator="+"
              left: Literal[14,15] value=1 raw="1"
              right: Literal[16,17] value=1 raw="1"
        elements[1]: CallExpression[20,36]
          callee: MemberExpression[20,31]
            object: TemplateLiteral[20,24]
              quasis: TemplateElement[21,23] value={"raw":"ab","cooked":"ab"} tail
            property: Identifier[25,31] name="concat"
          arguments: TemplateLiteral[32,35]
            quasis: TemplateElement[33,34] value={"raw":"c","cooked":"c"} tail
        elements[2]: CallExpression[37,56]
          callee: MemberExpression[37,51]
            object: TemplateLiteral[37,44]
              quasis[0]: TemplateElement[38,39] value={"raw":"a","cooked":"a"}
              quasis[1]: TemplateElement[43,43] value={"raw":"","cooked":""} tail
              expressions: Literal[41,42] value=1 raw="1"
            property: Identifier[45,51] name="concat"
          arguments: Literal[52,55] value="b" raw="\"b\""
        elements[3]: MemberExpression[57,76]
          object: CallExpression[57,74]
            callee: MemberExpression[57,65]
              object: Identifier[57,61] name="Math"
              property: Identifier[62,65] name="max"
            arguments[0]: Literal[66,69] value=1.5 raw="1.5"
            arguments[1]: Literal[70,73] value=2.5 raw="2.5"
          property: Identifier[75,76] name="x"
        elements[4]: CallExpression[77,93]
          callee: CallExpression[77,91]
            callee: MemberExpression[77,85]
              object: Identifier[77,81] name="Math"
              property: Identifier[82,85] name="min"
            arguments[0]: UnaryExpression[86,88] prefix operator="-"
              argument: Literal[87,88] value=1 raw="1"
            arguments[1]: Literal[89,90] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
x =
  [
    Math.abs(-(1 + 1)),
    `ab`.concat(`c`),
    `a${1}`.concat("b"),
    Math.max(1.5, 2.5).x,
    Math.min(-1, 2)()
  ];
```

## prints {"mode":"minify"}: code

```
x=[Math.abs(-(1+1)),`ab`.concat(`c`),`a${1}`.concat("b"),Math.max(1.5,2.5).x,Math.min(-1,2)()];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[2,"abc","a1".concat("b"),2.5.x,(-1)()];
```

## prints {"mode":"copy"}: code

```
x=[Math.abs(-(1+1)),`ab`.concat(`c`),`a${1}`.concat("b"),Math.max(1.5,2.5).x,Math.min(-1,2)()]
```
