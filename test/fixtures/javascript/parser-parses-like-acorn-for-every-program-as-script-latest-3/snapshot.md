## tokenizes: tokens

```
for[0,3] ([4,5] var[5,8] name[9,10] =[11,12] num[13,14] ;[14,15] name[16,17] </>/<=/>=[18,19] num[20,22] ;[22,23] name[24,25] ++/--[25,27] )[27,28] {[29,30] continue[31,39] ;[39,40] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ForStatement[0,42]
    init: VariableDeclaration[5,14] kind="var"
      declarations: VariableDeclarator[9,14]
        id: Identifier[9,10] name="i"
        init: Literal[13,14] value=0 raw="0"
    test: BinaryExpression[16,22] operator="<"
      left: Identifier[16,17] name="i"
      right: Literal[20,22] value=10 raw="10"
    update: UpdateExpression[24,27] operator="++"
      argument: Identifier[24,25] name="i"
    body: BlockStatement[29,42]
      body: ContinueStatement[31,40]
```

## prints {"mode":"beautify"}: code

```
for (var i = 0; i < 10; i++) {
  continue;
}
```

## prints {"mode":"minify"}: code

```
for(var i=0;i<10;i++){continue}
```

## prints {"mode":"copy"}: code

```
for (var i = 0; i < 10; i++) { continue; }
```
