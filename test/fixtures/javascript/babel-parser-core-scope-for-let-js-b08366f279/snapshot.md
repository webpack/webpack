## tokenizes: tokens

```
for[0,3] ([4,5] name[5,8] name[9,10] =[11,12] num[13,14] ;[14,15] ;[15,16] )[16,17] {[18,19] name[24,27] name[28,29] ;[29,30] }[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ForStatement[0,32]
    init: VariableDeclaration[5,14] kind="let"
      declarations: VariableDeclarator[9,14]
        id: Identifier[9,10] name="i"
        init: Literal[13,14] value=0 raw="0"
    body: BlockStatement[18,32]
      body: VariableDeclaration[24,30] kind="let"
        declarations: VariableDeclarator[28,29]
          id: Identifier[28,29] name="i"
```

## prints {"mode":"beautify"}: code

```
for (let i = 0; ;) {
  let i;
}
```

## prints {"mode":"minify"}: code

```
for(let i=0;;){let i}
```

## prints {"mode":"copy"}: code

```
for (let i = 0;;) {
    let i;
}

```
