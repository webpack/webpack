## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] for[23,26] name[27,32] ([32,33] ([33,34] name[34,37] )[37,38] name[39,41] name[42,45] )[45,46] ;[46,47] for[50,53] name[54,59] ([59,60] ([60,61] name[61,64] )[64,65] .[65,66] name[66,67] name[68,70] name[71,74] )[74,75] ;[75,76] for[79,82] name[83,88] ([88,89] ([89,90] name[90,93] )[93,94] [[94,95] name[95,96] ][96,97] name[98,100] name[101,104] )[104,105] ;[105,106] for[109,112] name[113,118] ([118,119] ([119,120] name[120,123] )[123,124] ([124,125] )[125,126] [[126,127] name[127,128] ][128,129] name[130,132] name[133,136] )[136,137] ;[137,138] }[139,140] end=141
```

## parses: tree

```
Program[0,141] sourceType="script"
  body: FunctionDeclaration[0,140] async
    id: Identifier[15,16] name="a"
    body: BlockStatement[19,140]
      body[0]: ForOfStatement[23,47] await
        left: Identifier[34,37] name="let"
        right: Identifier[42,45] name="foo"
        body: EmptyStatement[46,47]
      body[1]: ForOfStatement[50,76] await
        left: MemberExpression[60,67]
          object: Identifier[61,64] name="let"
          property: Identifier[66,67] name="a"
        right: Identifier[71,74] name="foo"
        body: EmptyStatement[75,76]
      body[2]: ForOfStatement[79,106] await
        left: MemberExpression[89,97] computed
          object: Identifier[90,93] name="let"
          property: Identifier[95,96] name="a"
        right: Identifier[101,104] name="foo"
        body: EmptyStatement[105,106]
      body[3]: ForOfStatement[109,138] await
        left: MemberExpression[119,129] computed
          object: CallExpression[119,126]
            callee: Identifier[120,123] name="let"
          property: Identifier[127,128] name="a"
        right: Identifier[133,136] name="foo"
        body: EmptyStatement[137,138]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (2:13)
```
