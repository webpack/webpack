## tokenizes: tokens

```
for[0,3] ([4,5] comment[5,26|7,24|5,7]/* name[27,30] name[31,32] =[34,35] num[36,37] ;[37,38] name[39,40] </>/<=/>=[41,42] num[43,44] ;[44,45] name[46,47] ++/--[47,49] )[49,50] {[51,52] }[52,53] for[54,57] ([58,59] comment[59,80|61,78|59,61]/* name[81,84] [[86,87] name[87,88] ,[88,89] name[89,90] ][90,91] in[92,94] name[95,96] )[96,97] name[98,101] ([101,102] )[102,103] ;[103,104] for[105,108] ([109,110] comment[110,131|112,129|110,112]/* const[132,137] {[139,140] name[140,141] ,[141,142] name[142,143] }[143,144] name[145,147] name[148,149] )[149,150] name[151,154] ([154,155] )[155,156] ;[156,157] for[158,161] ([162,163] comment[166,184|168,184|166,168]// name[187,190] name[191,192] =[194,195] num[196,197] ,[197,198] name[199,200] =[202,203] num[204,205] ;[205,206] name[209,210] </>/<=/>=[211,212] num[213,214] ;[214,215] name[218,219] ++/--[219,221] )[222,223] {[224,225] }[225,226] for[227,230] ([231,232] comment[232,253|234,251|232,234]/* name[254,255] =[257,258] num[259,260] ;[260,261] name[262,263] </>/<=/>=[264,265] num[266,267] ;[267,268] name[269,270] ++/--[270,272] )[272,273] {[274,275] }[275,276] end=277
```

## parses: tree

```
Program[0,277] sourceType="module"
  body[0]: ForStatement[0,53]
    init: VariableDeclaration[27,37] kind="let"
      declarations: VariableDeclarator[31,37]
        id: Identifier[31,32] name="i"
        init: Literal[36,37] value=0 raw="0"
    test: BinaryExpression[39,44] operator="<"
      left: Identifier[39,40] name="i"
      right: Literal[43,44] value=1 raw="1"
    update: UpdateExpression[46,49] operator="++"
      argument: Identifier[46,47] name="i"
    body: BlockStatement[51,53]
  body[1]: ForInStatement[54,104]
    left: VariableDeclaration[81,91] kind="let"
      declarations: VariableDeclarator[86,91]
        id: ArrayPattern[86,91]
          elements[0]: Identifier[87,88] name="a"
          elements[1]: Identifier[89,90] name="b"
    right: Identifier[95,96] name="c"
    body: ExpressionStatement[98,104]
      expression: CallExpression[98,103]
        callee: Identifier[98,101] name="foo"
  body[2]: ForOfStatement[105,157]
    left: VariableDeclaration[132,144] kind="const"
      declarations: VariableDeclarator[139,144]
        id: ObjectPattern[139,144]
          properties[0]: Property[140,141] shorthand kind="init"
            key: Identifier[140,141] name="a"
            value: Identifier[140,141] name="a"
          properties[1]: Property[142,143] shorthand kind="init"
            key: Identifier[142,143] name="b"
            value: Identifier[142,143] name="b"
    right: Identifier[148,149] name="c"
    body: ExpressionStatement[151,157]
      expression: CallExpression[151,156]
        callee: Identifier[151,154] name="foo"
  body[3]: ForStatement[158,226]
    init: VariableDeclaration[187,205] kind="let"
      declarations[0]: VariableDeclarator[191,197]
        id: Identifier[191,192] name="i"
        init: Literal[196,197] value=0 raw="0"
      declarations[1]: VariableDeclarator[199,205]
        id: Identifier[199,200] name="j"
        init: Literal[204,205] value=1 raw="1"
    test: BinaryExpression[209,214] operator="<"
      left: Identifier[209,210] name="i"
      right: Literal[213,214] value=1 raw="1"
    update: UpdateExpression[218,221] operator="++"
      argument: Identifier[218,219] name="i"
    body: BlockStatement[224,226]
  body[4]: ForStatement[227,276]
    init: AssignmentExpression[254,260] operator="="
      left: Identifier[254,255] name="i"
      right: Literal[259,260] value=0 raw="0"
    test: BinaryExpression[262,267] operator="<"
      left: Identifier[262,263] name="i"
      right: Literal[266,267] value=1 raw="1"
    update: UpdateExpression[269,272] operator="++"
      argument: Identifier[269,270] name="i"
    body: BlockStatement[274,276]
```

## prints {"mode":"beautify"}: code

```
for (let i = 0; i < 1; i++) {}
for (let [a, b] in c) foo();
for (const { a, b } of c) foo();
for (let i = 0, j = 1; i < 1; i++) {}
for (i = 0; i < 1; i++) {}
```

## prints {"mode":"minify"}: code

```
for(let i=0;i<1;i++){}for(let[a,b]in c)foo();for(const{a,b}of c)foo();for(let i=0,j=1;i<1;i++){}for(i=0;i<1;i++){}
```

## prints {"mode":"copy"}: code

```
for (/* prettier-ignore */ let i  = 0; i < 1; i++) {}
for (/* prettier-ignore */ let  [a,b] in c) foo();
for (/* prettier-ignore */ const  {a,b} of c) foo();
for (
  // prettier-ignore
  let i  = 0, j  = 1;
  i < 1;
  i++
) {}
for (/* prettier-ignore */ i  = 0; i < 1; i++) {}

```
