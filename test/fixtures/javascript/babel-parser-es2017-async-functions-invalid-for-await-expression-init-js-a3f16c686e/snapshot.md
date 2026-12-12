## tokenizes: tokens

```
for[0,3] ([4,5] name[5,10] name[11,18]="of" [[19,20] num[20,21] ][21,22] ;[22,23] ;[23,24] )[24,25] ;[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ForStatement[0,26]
    init: AwaitExpression[5,22]
      argument: MemberExpression[11,22] computed
        object: Identifier[11,18] name="of"
        property: Literal[20,21] value=0 raw="0"
    body: EmptyStatement[25,26]
```

## prints {"mode":"beautify"}: code

```
for (await of[0]; ;) ;
```

## prints {"mode":"minify"}: code

```
for(await of[0];;);
```

## prints {"mode":"copy"}: code

```
for (await o\u0066 [0];;);

```
