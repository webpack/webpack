## tokenizes: tokens

```
for[0,3] ([4,5] name[5,8] [[9,10] name[10,11] ,[11,12] name[13,14] =[15,16] name[17,18] ][18,19] name[20,22] name[23,24] )[24,25] ;[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ForOfStatement[0,26]
    left: VariableDeclaration[5,19] kind="let"
      declarations: VariableDeclarator[9,19]
        id: ArrayPattern[9,19]
          elements[0]: Identifier[10,11] name="a"
          elements[1]: AssignmentPattern[13,18]
            left: Identifier[13,14] name="b"
            right: Identifier[17,18] name="c"
    right: Identifier[23,24] name="d"
    body: EmptyStatement[25,26]
```

## prints {"mode":"beautify"}: code

```
for (let [a, b = c] of d) ;
```

## prints {"mode":"minify"}: code

```
for(let[a,b=c]of d);
```

## prints {"mode":"copy"}: code

```
for (let [a, b = c] of d);
```
