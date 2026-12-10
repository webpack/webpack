## tokenizes: tokens

```
for[0,3] ([4,5] name[5,8] in[9,11] name[12,13] )[13,14] {[15,16] }[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="script"
  body: ForInStatement[0,17]
    left: Identifier[5,8] name="let"
    right: Identifier[12,13] name="x"
    body: BlockStatement[15,17]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:5)
```
