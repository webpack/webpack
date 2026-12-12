## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] for[21,24] ([25,26] name[26,27] name[28,30] name[31,32] )[32,33] ;[33,34] }[35,36] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: FunctionDeclaration[0,36] async
    id: Identifier[15,16] name="a"
    body: BlockStatement[19,36]
      body: ForOfStatement[21,34]
        left: Identifier[26,27] name="b"
        right: Identifier[31,32] name="c"
        body: EmptyStatement[33,34]
```

## prints {"mode":"beautify"}: code

```
async function a() {
  for (b of c) ;
}
```

## prints {"mode":"minify"}: code

```
async function a(){for(b of c);}
```

## prints {"mode":"copy"}: code

```
async function a() { for (b of c); }

```
