## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] return[14,20] [[20,21] string[21,26|22,25]="abc" .[26,27] name[27,33] ,[33,34] [[34,35] num[35,36] ,[36,37] ,[37,38] name[38,39] ][39,40] .[40,41] name[41,47] +/-[47,48] num[48,49] ,[49,50] [[50,51] name[51,52] ([52,53] )[53,54] ][54,55] .[55,56] name[56,62] ,[62,63] regexp[63,69|64,68]=/a\/b/ .[69,70] name[70,76] ,[76,77] string[77,81|78,80]="ab" .[81,82] name[82,88] .[88,89] name[89,90] ,[90,91] string[91,95|92,94]="ab" .[95,96] name[96,102] ([102,103] )[103,104] ,[104,105] string[105,109|106,108]="ab" .[109,110] name[110,116] `[116,117] template[117,117] `[117,118] ,[118,119] delete[119,125] string[125,129|126,128]="ab" .[129,130] name[130,136] ][136,137] }[137,138] end=138
```

## parses: tree

```
Program[0,138] sourceType="module"
  body: FunctionDeclaration[0,138]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,138]
      body: ReturnStatement[14,137]
        argument: ArrayExpression[20,137]
          elements[0]: MemberExpression[21,33]
            object: Literal[21,26] value="abc" raw="\"abc\""
            property: Identifier[27,33] name="length"
          elements[1]: BinaryExpression[34,49] operator="+"
            left: MemberExpression[34,47]
              object: ArrayExpression[34,40]
                elements[0]: Literal[35,36] value=1 raw="1"
                elements[1]: null
                elements[2]: Identifier[38,39] name="a"
              property: Identifier[41,47] name="length"
            right: Literal[48,49] value=1 raw="1"
          elements[2]: MemberExpression[50,62]
            object: ArrayExpression[50,55]
              elements: CallExpression[51,54]
                callee: Identifier[51,52] name="g"
            property: Identifier[56,62] name="length"
          elements[3]: MemberExpression[63,76]
            object: Literal[63,69] raw="/a\\/b/"
            property: Identifier[70,76] name="source"
          elements[4]: MemberExpression[77,90]
            object: MemberExpression[77,88]
              object: Literal[77,81] value="ab" raw="\"ab\""
              property: Identifier[82,88] name="length"
            property: Identifier[89,90] name="x"
          elements[5]: CallExpression[91,104]
            callee: MemberExpression[91,102]
              object: Literal[91,95] value="ab" raw="\"ab\""
              property: Identifier[96,102] name="length"
          elements[6]: TaggedTemplateExpression[105,118]
            tag: MemberExpression[105,116]
              object: Literal[105,109] value="ab" raw="\"ab\""
              property: Identifier[110,116] name="length"
            quasi: TemplateLiteral[116,118]
              quasis: TemplateElement[117,117] value={"raw":"","cooked":""} tail
          elements[7]: UnaryExpression[119,136] prefix operator="delete"
            argument: MemberExpression[125,136]
              object: Literal[125,129] value="ab" raw="\"ab\""
              property: Identifier[130,136] name="length"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  return [
    "abc".length,
    [1, , a].length + 1,
    [g()].length,
    /a\/b/.source,
    "ab".length.x,
    "ab".length(),
    "ab".length``,
    delete "ab".length
  ];
}
```

## prints {"mode":"minify"}: code

```
function f(a){return["abc".length,[1,,a].length+1,[g()].length,/a\/b/.source,"ab".length.x,"ab".length(),"ab".length``,delete"ab".length]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(e){return[3,4,[g()].length,"a\\/b",2..x,"ab".length(),"ab".length``,delete"ab".length]}
```

## prints {"mode":"copy"}: code

```
function f(a){return["abc".length,[1,,a].length+1,[g()].length,/a\/b/.source,"ab".length.x,"ab".length(),"ab".length``,delete"ab".length]}
```
