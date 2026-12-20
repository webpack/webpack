## tokenizes: tokens

```
ident[0,1] whitespace[1,3] left-curly-bracket[3,4] whitespace[4,6] ident[6,8] whitespace[8,10] colon[10,11] whitespace[11,13] ident[13,15] whitespace[15,17] semicolon[17,18] whitespace[18,20] ident[20,22] whitespace[22,24] colon[24,25] whitespace[25,27] ident[27,29] whitespace[29,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[3,32]
    prelude[0]: Ident[0,1] value="s"
    prelude[1]: Whitespace[1,3] value="  "
    declarations[0]: Declaration[6,17] name="p0" name[6,8] value[13,15]
      value: Ident[13,15] value="v0"
    declarations[1]: Declaration[20,31] name="p1" name[20,22] value[27,29]
      value: Ident[27,29] value="v1"
```

## prints {"mode":"beautify"}: code

```
s {
  p0: v0;
  p1: v1;
}

```

## prints {"mode":"minify"}: code

```
s{p0:v0;p1:v1}
```

## prints {"mode":"copy"}: code

```
s  {  p0  :  v0  ;  p1  :  v1  }
```
