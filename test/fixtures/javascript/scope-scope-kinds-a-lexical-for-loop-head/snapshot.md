## tokenizes: tokens

```
for[0,3] ([4,5] name[5,8] name[9,10] =[11,12] num[13,14] ;[14,15] name[16,17] </>/<=/>=[18,19] num[20,22] ;[22,23] name[24,25] ++/--[25,27] )[27,28] {[29,30] name[31,41] ([41,42] ([42,43] )[43,44] =>[45,47] name[48,49] )[49,50] ;[50,51] }[52,53] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body: ForStatement[0,53]
    init: VariableDeclaration[5,14] kind="let"
      declarations: VariableDeclarator[9,14]
        id: Identifier[9,10] name="i"
        init: Literal[13,14] value=0 raw="0"
    test: BinaryExpression[16,22] operator="<"
      left: Identifier[16,17] name="i"
      right: Literal[20,22] value=10 raw="10"
    update: UpdateExpression[24,27] operator="++"
      argument: Identifier[24,25] name="i"
    body: BlockStatement[29,53]
      body: ExpressionStatement[31,51]
        expression: CallExpression[31,50]
          callee: Identifier[31,41] name="setTimeout"
          arguments: ArrowFunctionExpression[42,49] expression
            body: Identifier[48,49] name="i"
```

## prints {"mode":"beautify"}: code

```
for (let i = 0; i < 10; i++) {
  setTimeout(() => i);
}
```

## prints {"mode":"minify"}: code

```
for(let i=0;i<10;i++){setTimeout(()=>i)}
```

## prints {"mode":"copy"}: code

```
for (let i = 0; i < 10; i++) { setTimeout(() => i); }
```
