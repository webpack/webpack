## tokenizes: tokens

```
for[0,3] name[4,9] ([10,11] const[11,16] name[17,18] name[19,21] name[22,23] )[23,24] ;[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ForOfStatement[0,25] await
    left: VariableDeclaration[11,18] kind="const"
      declarations: VariableDeclarator[17,18]
        id: Identifier[17,18] name="a"
    right: Identifier[22,23] name="b"
    body: EmptyStatement[24,25]
```

## prints {"mode":"beautify"}: code

```
for await (const a of b) ;
```

## prints {"mode":"minify"}: code

```
for await(const a of b);
```

## prints {"mode":"copy"}: code

```
for await (const a of b);
```
