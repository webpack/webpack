## tokenizes: tokens

```
for[0,3] ([4,5] name[5,8] {[9,10] }[10,11] in[12,14] num[15,16] )[16,17] ;[17,18] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ForInStatement[0,18]
    left: VariableDeclaration[5,11] kind="let"
      declarations: VariableDeclarator[9,11]
        id: ObjectPattern[9,11]
    right: Literal[15,16] value=0 raw="0"
    body: EmptyStatement[17,18]
```

## prints {"mode":"beautify"}: code

```
for (let {} in 0) ;
```

## prints {"mode":"minify"}: code

```
for(let{}in 0);
```

## prints {"mode":"copy"}: code

```
for (let {} in 0);

```
