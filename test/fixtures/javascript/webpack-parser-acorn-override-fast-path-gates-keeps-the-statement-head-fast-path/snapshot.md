## tokenizes: tokens

```
for[0,3] ([4,5] name[5,8] name[9,10] =[11,12] num[13,14] ;[14,15] name[16,17] </>/<=/>=[18,19] num[20,21] ;[21,22] name[23,24] ++/--[24,26] )[26,27] name[28,29] ([29,30] name[30,31] )[31,32] ;[32,33] while[34,39] ([40,41] name[41,42] )[42,43] name[44,45] ([45,46] )[46,47] ;[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body[0]: ForStatement[0,33]
    init: VariableDeclaration[5,14] kind="let"
      declarations: VariableDeclarator[9,14]
        id: Identifier[9,10] name="i"
        init: Literal[13,14] value=0 raw="0"
    test: BinaryExpression[16,21] operator="<"
      left: Identifier[16,17] name="i"
      right: Literal[20,21] value=2 raw="2"
    update: UpdateExpression[23,26] operator="++"
      argument: Identifier[23,24] name="i"
    body: ExpressionStatement[28,33]
      expression: CallExpression[28,32]
        callee: Identifier[28,29] name="f"
        arguments: Identifier[30,31] name="i"
  body[1]: WhileStatement[34,48]
    test: Identifier[41,42] name="a"
    body: ExpressionStatement[44,48]
      expression: CallExpression[44,47]
        callee: Identifier[44,45] name="b"
```

## prints {"mode":"beautify"}: code

```
for (let i = 0; i < 2; i++) f(i);
while (a) b();
```

## prints {"mode":"minify"}: code

```
for(let i=0;i<2;i++)f(i);while(a)b();
```

## prints {"mode":"copy"}: code

```
for (let i = 0; i < 2; i++) f(i); while (a) b();
```
