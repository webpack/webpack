## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] {[3,4] [[4,5] num[5,6] ?[6,7] string[7,12|8,11]="foo" :[12,13] name[13,14] ][14,15] :[15,16] num[16,17] ,[17,18] [[18,19] num[19,20] +/-[20,21] num[21,22] ][22,23] :[23,24] num[24,25] ,[25,26] [[26,27] +/-[27,28] num[28,29] ][29,30] :[30,31] num[31,32] ,[32,33] [[33,34] `[34,35] template[35,36] ${[36,38] num[38,39] }[39,40] template[40,40] `[40,41] ][41,42] :[42,43] num[43,44] ,[44,45] [[45,46] name[46,47] ][47,48] :[48,49] num[49,50] }[50,51] ,[51,52] string[52,58|53,57]="1234" .[58,59] name[59,65] ([65,66] num[66,67] +/-[67,68] num[68,69] )[69,70] ,[70,71] ([71,72] string[72,76|73,75]="12" +/-[76,77] string[77,81|78,80]="34" )[81,82] .[82,83] name[83,89] ([89,90] num[90,91] )[91,92] ,[92,93] string[93,98|94,97]="foo" .[98,99] name[99,109] ([109,110] string[110,115|111,114]="bar" .[115,116] name[116,122] )[122,123] ][123,124] end=125
```

## parses: tree

```
Program[0,125] sourceType="module"
  body: ExpressionStatement[0,124]
    expression: AssignmentExpression[0,124] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,124]
        elements[0]: ObjectExpression[3,51]
          properties[0]: Property[4,17] computed kind="init"
            key: ConditionalExpression[5,14]
              test: Literal[5,6] value=1 raw="1"
              consequent: Literal[7,12] value="foo" raw="\"foo\""
              alternate: Identifier[13,14] name="b"
            value: Literal[16,17] value=1 raw="1"
          properties[1]: Property[18,25] computed kind="init"
            key: BinaryExpression[19,22] operator="+"
              left: Literal[19,20] value=1 raw="1"
              right: Literal[21,22] value=2 raw="2"
            value: Literal[24,25] value=2 raw="2"
          properties[2]: Property[26,32] computed kind="init"
            key: UnaryExpression[27,29] prefix operator="-"
              argument: Literal[28,29] value=1 raw="1"
            value: Literal[31,32] value=3 raw="3"
          properties[3]: Property[33,44] computed kind="init"
            key: TemplateLiteral[34,41]
              quasis[0]: TemplateElement[35,36] value={"raw":"a","cooked":"a"}
              quasis[1]: TemplateElement[40,40] value={"raw":"","cooked":""} tail
              expressions: Literal[38,39] value=1 raw="1"
            value: Literal[43,44] value=4 raw="4"
          properties[4]: Property[45,50] computed kind="init"
            key: Identifier[46,47] name="c"
            value: Literal[49,50] value=5 raw="5"
        elements[1]: CallExpression[52,70]
          callee: MemberExpression[52,65]
            object: Literal[52,58] value="1234" raw="\"1234\""
            property: Identifier[59,65] name="charAt"
          arguments: BinaryExpression[66,69] operator="-"
            left: Literal[66,67] value=6 raw="6"
            right: Literal[68,69] value=5 raw="5"
        elements[2]: CallExpression[71,92]
          callee: MemberExpression[71,89]
            object: BinaryExpression[72,81] operator="+"
              left: Literal[72,76] value="12" raw="\"12\""
              right: Literal[77,81] value="34" raw="\"34\""
            property: Identifier[83,89] name="charAt"
          arguments: Literal[90,91] value=0 raw="0"
        elements[3]: CallExpression[93,123]
          callee: MemberExpression[93,109]
            object: Literal[93,98] value="foo" raw="\"foo\""
            property: Identifier[99,109] name="charCodeAt"
          arguments: MemberExpression[110,122]
            object: Literal[110,115] value="bar" raw="\"bar\""
            property: Identifier[116,122] name="length"
```

## prints {"mode":"beautify"}: code

```
x =
  [
    { [1 ? "foo" : b]: 1, [1 + 2]: 2, [-1]: 3, [`a${1}`]: 4, [c]: 5 },
    "1234".charAt(6 - 5),
    ("12" + "34").charAt(0),
    "foo".charCodeAt("bar".length)
  ];
```

## prints {"mode":"minify"}: code

```
x=[{[1?"foo":b]:1,[1+2]:2,[-1]:3,[`a${1}`]:4,[c]:5},"1234".charAt(6-5),("12"+"34").charAt(0),"foo".charCodeAt("bar".length)];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[{foo:1,3:2,"-1":3,a1:4,[c]:5},"2","1",NaN];
```

## prints {"mode":"copy"}: code

```
x=[{[1?"foo":b]:1,[1+2]:2,[-1]:3,[`a${1}`]:4,[c]:5},"1234".charAt(6-5),("12"+"34").charAt(0),"foo".charCodeAt("bar".length)]

```
