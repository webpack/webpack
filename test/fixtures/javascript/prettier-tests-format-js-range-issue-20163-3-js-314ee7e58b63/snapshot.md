## tokenizes: tokens

```
for[0,3] ([4,5] name[5,8] name[9,10] =[11,12] num[13,14] ;[14,15] name[16,17] </>/<=/>=[18,19] name[20,21] ;[21,22] name[23,24] ++/--[24,26] )[26,27] {[28,29] }[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ForStatement[0,30]
    init: VariableDeclaration[5,14] kind="let"
      declarations: VariableDeclarator[9,14]
        id: Identifier[9,10] name="i"
        init: Literal[13,14] value=0 raw="0"
    test: BinaryExpression[16,21] operator="<"
      left: Identifier[16,17] name="i"
      right: Identifier[20,21] name="n"
    update: UpdateExpression[23,26] operator="++"
      argument: Identifier[23,24] name="i"
    body: BlockStatement[28,30]
```

## prints {"mode":"beautify"}: code

```
for (let i = 0; i < n; i++) {}
```

## prints {"mode":"minify"}: code

```
for(let i=0;i<n;i++){}
```

## prints {"mode":"copy"}: code

```
for (let i = 0; i < n; i++) {}

```
