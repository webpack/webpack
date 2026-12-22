## tokenizes: tokens

```
for[0,3] ([4,5] var[5,8] name[9,10] in[11,13] name[14,15] )[15,16] ;[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ForInStatement[0,17]
    left: VariableDeclaration[5,10] kind="var"
      declarations: VariableDeclarator[9,10]
        id: Identifier[9,10] name="a"
    right: Identifier[14,15] name="b"
    body: EmptyStatement[16,17]
```

## prints {"mode":"beautify"}: code

```
for (var a in b) ;
```

## prints {"mode":"minify"}: code

```
for(var a in b);
```

## prints {"mode":"copy"}: code

```
for (var a in b);

```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["VariableDeclaration"],"exit":false,"at":[{"type":"VariableDeclaration","do":"setText","args":[{"Part":"kind"},"let"]}]}}: code

```
for(let a in b);
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["VariableDeclaration"],"exit":false,"at":[{"type":"VariableDeclaration","do":"setText","args":[{"Part":"kind"},"let"]}]}}: visits

```
VariableDeclaration[5,10] !setText
```
