## tokenizes: tokens

```
length 2586979, sha256 f9c3e8c5d8084fb1
ident[0,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,8] whitespace[8,9] colon[9,10] whitespace[10,11] dimension[11,14|11,12|12,14]integer whitespace[14,15] semicolon[15,16] white
…
ce[143998,143999] dimension[143999,144002|143999,144000|144000,144002]integer whitespace[144002,144003] semicolon[144003,144004] whitespace[144004,144005] right-curly-bracket[144005,144006] end=144006
```

## parses: tree

```
length 2385952, sha256 d8cf875d6cbb46de
Stylesheet[0,144006]
  rules: QualifiedRule[0,144006] block[3,144006]
    prelude[0]: Ident[0,2] value="ul"
    prelude[1]: Whitespace[2,3] value=" "
    declarations[0]: Declaration[5,15] name="gap" 
…
arations[11999]: Declaration[143993,144003] name="gap" name[143993,143996] value[143999,144002]
      value: Dimension[143999,144002] name="px" value=1 integer name[144000,144002] value[143999,144000]
```

## prints {"mode":"beautify"}: code

```
length 144006, sha256 6d7f1ca54d25d96b
ul {
  gap: 1px;
  gap: 1px;
  gap: 1px;
  gap: 1px;
  gap: 1px;
  gap: 1px;
  gap: 1px;
  gap: 1px;
  gap: 1px;
  gap: 1px;
  gap: 1px;
  gap: 1px;
  gap: 1px;
  gap: 1px;
  gap: 1px;
  gap: 1px;
  g
…
: 1px;
  gap: 1px;
  gap: 1px;
  gap: 1px;
  gap: 1px;
  gap: 1px;
  gap: 1px;
  gap: 1px;
  gap: 1px;
  gap: 1px;
  gap: 1px;
  gap: 1px;
  gap: 1px;
  gap: 1px;
  gap: 1px;
  gap: 1px;
  gap: 1px;
}
```

## prints {"mode":"minify"}: code

```
ul{gap:1px}
```

## prints {"mode":"copy"}: code

```
length 144006, sha256 be4fe6ca35bad420
ul { gap : 1px ; gap : 1px ; gap : 1px ; gap : 1px ; gap : 1px ; gap : 1px ; gap : 1px ; gap : 1px ; gap : 1px ; gap : 1px ; gap : 1px ; gap : 1px ; gap : 1px ; gap : 1px ; gap : 1px ; gap : 1px ; gap
…
 1px ; gap : 1px ; gap : 1px ; gap : 1px ; gap : 1px ; gap : 1px ; gap : 1px ; gap : 1px ; gap : 1px ; gap : 1px ; gap : 1px ; gap : 1px ; gap : 1px ; gap : 1px ; gap : 1px ; gap : 1px ; gap : 1px ; }
```
