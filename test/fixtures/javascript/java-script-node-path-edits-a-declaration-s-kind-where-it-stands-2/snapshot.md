## tokenizes: tokens

```
for[0,3] ([4,5] var[5,8] name[9,10] =[11,12] num[13,14] in[15,17] name[18,19] )[19,20] ;[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="script"
  body: ForInStatement[0,21]
    left: VariableDeclaration[5,14] kind="var"
      declarations: VariableDeclarator[9,14]
        id: Identifier[9,10] name="a"
        init: Literal[13,14] value=1 raw="1"
    right: Identifier[18,19] name="b"
    body: EmptyStatement[20,21]
```

## prints {"mode":"beautify"}: code

```
throws: for-in loop variable declaration may not have an initializer (1:5)
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["VariableDeclaration"],"exit":false,"at":[{"type":"VariableDeclaration","do":"setText","args":[{"Part":"kind"},"let"]}]}}: code

```
for(var a=1 in b);
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["VariableDeclaration"],"exit":false,"at":[{"type":"VariableDeclaration","do":"setText","args":[{"Part":"kind"},"let"]}]}}: visits

```
VariableDeclaration[5,14] !setText: javascript syntax: a VariableDeclaration's kind cannot be "let": only a var declaration gives a value in a for-in head
```
