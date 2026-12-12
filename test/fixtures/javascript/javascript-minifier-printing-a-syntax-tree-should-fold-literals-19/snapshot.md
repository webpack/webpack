## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] string[3,15|4,14]="abcdef/b./" .[15,16] name[16,23] ([23,24] regexp[24,28|25,27]=/b./ )[28,29] ,[29,30] string[30,41|31,40]="abcdef1,2" .[41,42] name[42,49] ([49,50] [[50,51] num[51,52] ,[52,53] num[53,54] ][54,55] )[55,56] ,[56,57] string[57,61|58,60]="ab" .[61,62] name[62,70] ([70,71] regexp[71,74|72,73]=/b/ )[74,75] ,[75,76] string[76,80|77,79]="ab" .[80,81] name[81,91] ([91,92] [[92,93] num[93,94] ][94,95] )[95,96] ,[96,97] string[97,100|98,99]="a" .[100,101] name[101,107] ([107,108] [[108,109] num[109,110] ,[110,111] num[111,112] ][112,113] ,[113,114] regexp[114,117|115,116]=/x/ )[117,118] ,[118,119] string[119,122|120,121]="a" .[122,123] name[123,130] ([130,131] [[131,132] name[132,133] ([133,134] )[134,135] ][135,136] )[136,137] ][137,138] end=139
```

## parses: tree

```
Program[0,139] sourceType="module"
  body: ExpressionStatement[0,138]
    expression: AssignmentExpression[0,138] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,138]
        elements[0]: CallExpression[3,29]
          callee: MemberExpression[3,23]
            object: Literal[3,15] value="abcdef/b./" raw="\"abcdef/b./\""
            property: Identifier[16,23] name="indexOf"
          arguments: Literal[24,28] raw="/b./"
        elements[1]: CallExpression[30,56]
          callee: MemberExpression[30,49]
            object: Literal[30,41] value="abcdef1,2" raw="\"abcdef1,2\""
            property: Identifier[42,49] name="indexOf"
          arguments: ArrayExpression[50,55]
            elements[0]: Literal[51,52] value=1 raw="1"
            elements[1]: Literal[53,54] value=2 raw="2"
        elements[2]: CallExpression[57,75]
          callee: MemberExpression[57,70]
            object: Literal[57,61] value="ab" raw="\"ab\""
            property: Identifier[62,70] name="includes"
          arguments: Literal[71,74] raw="/b/"
        elements[3]: CallExpression[76,96]
          callee: MemberExpression[76,91]
            object: Literal[76,80] value="ab" raw="\"ab\""
            property: Identifier[81,91] name="startsWith"
          arguments: ArrayExpression[92,95]
            elements: Literal[93,94] value=1 raw="1"
        elements[4]: CallExpression[97,118]
          callee: MemberExpression[97,107]
            object: Literal[97,100] value="a" raw="\"a\""
            property: Identifier[101,107] name="concat"
          arguments[0]: ArrayExpression[108,113]
            elements[0]: Literal[109,110] value=1 raw="1"
            elements[1]: Literal[111,112] value=2 raw="2"
          arguments[1]: Literal[114,117] raw="/x/"
        elements[5]: CallExpression[119,137]
          callee: MemberExpression[119,130]
            object: Literal[119,122] value="a" raw="\"a\""
            property: Identifier[123,130] name="indexOf"
          arguments: ArrayExpression[131,136]
            elements: CallExpression[132,135]
              callee: Identifier[132,133] name="f"
```

## prints {"mode":"beautify"}: code

```
x =
  [
    "abcdef/b./".indexOf(/b./),
    "abcdef1,2".indexOf([1, 2]),
    "ab".includes(/b/),
    "ab".startsWith([1]),
    "a".concat([1, 2], /x/),
    "a".indexOf([f()])
  ];
```

## prints {"mode":"minify"}: code

```
x=["abcdef/b./".indexOf(/b./),"abcdef1,2".indexOf([1,2]),"ab".includes(/b/),"ab".startsWith([1]),"a".concat([1,2],/x/),"a".indexOf([f()])];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[6,6,"ab".includes(/b/),"ab".startsWith([1]),"a1,2/x/","a".indexOf([f()])];
```

## prints {"mode":"copy"}: code

```
x=["abcdef/b./".indexOf(/b./),"abcdef1,2".indexOf([1,2]),"ab".includes(/b/),"ab".startsWith([1]),"a".concat([1,2],/x/),"a".indexOf([f()])]

```
