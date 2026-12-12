## tokenizes: tokens

```
{[0,1] for[1,4] ([5,6] const[6,11] name[12,19] name[20,22] [[23,24] name[24,27] ,[27,28] `[29,30] template[30,30] ${[30,32] name[32,35] }[35,36] template[36,39] `[39,40] ,[40,41] `[42,43] template[43,43] ${[43,45] name[45,48] }[48,49] template[49,55] `[55,56] ,[56,57] `[58,59] template[59,59] ${[59,61] name[61,64] }[64,65] template[65,74] `[74,75] ][75,76] )[76,77] {[78,79] }[79,80] }[80,81] {[82,83] for[83,86] ([87,88] const[88,93] name[94,101] name[102,104] [[105,106] num[106,109] ,[109,110] num[111,122]=123123123 ,[122,123] num[124,137]=1231231231 ,[137,138] num[139,156]=1312331233143 ][156,157] )[157,158] {[159,160] }[160,161] }[161,162] {[163,164] for[164,167] ([168,169] const[169,174] name[175,182] name[183,185] [[186,187] num[187,190] ,[190,191] num[192,203]=123123123 ,[203,204] num[205,218]=1231231231 ,[218,219] num[220,238]=13123312331432 ][238,239] )[239,240] {[241,242] }[242,243] }[243,244] {[245,246] for[246,249] ([250,251] const[251,256] name[257,264] name[265,267] [[268,269] num[269,272] ,[272,273] num[274,285]=123123123 ,[285,286] num[287,300]=1231231231 ,[300,301] num[302,321]=131233123314321 ][321,322] )[322,323] {[324,325] }[325,326] }[326,327] end=328
```

## parses: tree

```
Program[0,328] sourceType="module"
  body[0]: BlockStatement[0,81]
    body: ForOfStatement[1,80]
      left: VariableDeclaration[6,19] kind="const"
        declarations: VariableDeclarator[12,19]
          id: Identifier[12,19] name="srcPath"
      right: ArrayExpression[23,76]
        elements[0]: Identifier[24,27] name="src"
        elements[1]: TemplateLiteral[29,40]
          quasis[0]: TemplateElement[30,30] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[36,39] value={"raw":".js","cooked":".js"} tail
          expressions: Identifier[32,35] name="src"
        elements[2]: TemplateLiteral[42,56]
          quasis[0]: TemplateElement[43,43] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[49,55] value={"raw":"/index","cooked":"/index"} tail
          expressions: Identifier[45,48] name="src"
        elements[3]: TemplateLiteral[58,75]
          quasis[0]: TemplateElement[59,59] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[65,74] value={"raw":"/index.js","cooked":"/index.js"} tail
          expressions: Identifier[61,64] name="src"
      body: BlockStatement[78,80]
  body[1]: BlockStatement[82,162]
    body: ForOfStatement[83,161]
      left: VariableDeclaration[88,101] kind="const"
        declarations: VariableDeclarator[94,101]
          id: Identifier[94,101] name="srcPath"
      right: ArrayExpression[105,157]
        elements[0]: Literal[106,109] value=123 raw="123"
        elements[1]: Literal[111,122] value=123123123 raw="123_123_123"
        elements[2]: Literal[124,137] value=1231231231 raw="123_123_123_1"
        elements[3]: Literal[139,156] value=1312331233143 raw="13_123_3123_31_43"
      body: BlockStatement[159,161]
  body[2]: BlockStatement[163,244]
    body: ForOfStatement[164,243]
      left: VariableDeclaration[169,182] kind="const"
        declarations: VariableDeclarator[175,182]
          id: Identifier[175,182] name="srcPath"
      right: ArrayExpression[186,239]
        elements[0]: Literal[187,190] value=123 raw="123"
        elements[1]: Literal[192,203] value=123123123 raw="123_123_123"
        elements[2]: Literal[205,218] value=1231231231 raw="123_123_123_1"
        elements[3]: Literal[220,238] value=13123312331432 raw="13_123_3123_31_432"
      body: BlockStatement[241,243]
  body[3]: BlockStatement[245,327]
    body: ForOfStatement[246,326]
      left: VariableDeclaration[251,264] kind="const"
        declarations: VariableDeclarator[257,264]
          id: Identifier[257,264] name="srcPath"
      right: ArrayExpression[268,322]
        elements[0]: Literal[269,272] value=123 raw="123"
        elements[1]: Literal[274,285] value=123123123 raw="123_123_123"
        elements[2]: Literal[287,300] value=1231231231 raw="123_123_123_1"
        elements[3]: Literal[302,321] value=131233123314321 raw="13_123_3123_31_4321"
      body: BlockStatement[324,326]
```

## prints {"mode":"beautify"}: code

```
{
  for (
    const srcPath of [src, `${src}.js`, `${src}/index`, `${src}/index.js`]
  ) {}
}
{
  for (const srcPath of [123, 123123123, 1231231231, 1312331233143]) {}
}
{
  for (const srcPath of [123, 123123123, 1231231231, 0xbef825eaaa8]) {}
}
{
  for (const srcPath of [123, 123123123, 1231231231, 0x775b17b2aa91]) {}
}
```

## prints {"mode":"minify"}: code

```
{for(const srcPath of[src,`${src}.js`,`${src}/index`,`${src}/index.js`]){}}{for(const srcPath of[123,123123123,1231231231,1312331233143]){}}{for(const srcPath of[123,123123123,1231231231,0xbef825eaaa8]){}}{for(const srcPath of[123,123123123,1231231231,0x775b17b2aa91]){}}
```

## prints {"mode":"copy"}: code

```
{for (const srcPath of [src, `${src}.js`, `${src}/index`, `${src}/index.js`]) {}}
{for (const srcPath of [123, 123_123_123, 123_123_123_1, 13_123_3123_31_43]) {}}
{for (const srcPath of [123, 123_123_123, 123_123_123_1, 13_123_3123_31_432]) {}}
{for (const srcPath of [123, 123_123_123, 123_123_123_1, 13_123_3123_31_4321]) {}}

```
