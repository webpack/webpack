## tokenizes: tokens

```
for[0,3] ([4,5] name[5,10] name[11,12] =[13,14] name[15,16] ;[16,17] ;[17,18] )[18,19] {[20,21] }[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ForStatement[0,22]
    init: VariableDeclaration[5,16] kind="using"
      declarations: VariableDeclarator[11,16]
        id: Identifier[11,12] name="x"
        init: Identifier[15,16] name="a"
    body: BlockStatement[20,22]
```

## prints {"mode":"beautify"}: code

```
for (using x = a; ;) {}
```

## prints {"mode":"minify"}: code

```
for(using x=a;;){}
```

## prints {"mode":"copy"}: code

```
for (using x = a;;) {}
```
