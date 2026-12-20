## tokenizes: tokens

```
for[0,3] ([4,5] {[5,6] name[6,7] =[8,9] num[10,11] }[11,12] in[13,15] name[16,19] )[19,20] ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ForInStatement[0,21]
    left: ObjectPattern[5,12]
      properties: Property[6,11] shorthand kind="init"
        key: Identifier[6,7] name="x"
        value: AssignmentPattern[6,11]
          left: Identifier[6,7] name="x"
          right: Literal[10,11] value=0 raw="0"
    right: Identifier[16,19] name="arr"
    body: EmptyStatement[20,21]
```

## prints {"mode":"beautify"}: code

```
for ({ x = 0 } in arr) ;
```

## prints {"mode":"minify"}: code

```
for({x=0}in arr);
```

## prints {"mode":"copy"}: code

```
for ({x = 0} in arr);
```
