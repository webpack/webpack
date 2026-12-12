## tokenizes: tokens

```
ident[0,2] whitespace[2,4] comma[4,5] whitespace[5,7] ident[7,9] whitespace[9,11] left-curly-bracket[11,12] whitespace[12,14] ident[14,16] whitespace[16,18] colon[18,19] whitespace[19,21] ident[21,23] whitespace[23,25] semicolon[25,26] whitespace[26,28] ident[28,30] whitespace[30,32] colon[32,33] whitespace[33,35] ident[35,37] whitespace[37,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[11,40]
    prelude[0]: Ident[0,2] value="s0"
    prelude[1]: Whitespace[2,4] value="  "
    prelude[2]: Comma[4,5] value=","
    prelude[3]: Whitespace[5,7] value="  "
    prelude[4]: Ident[7,9] value="s1"
    prelude[5]: Whitespace[9,11] value="  "
    declarations[0]: Declaration[14,25] name="p0" name[14,16] value[21,23]
      value: Ident[21,23] value="v0"
    declarations[1]: Declaration[28,39] name="p1" name[28,30] value[35,37]
      value: Ident[35,37] value="v1"
```

## prints {"mode":"beautify"}: code

```
s0 , s1 {
  p0: v0;
  p1: v1;
}
```

## prints {"mode":"minify"}: code

```
s0,s1{p0:v0;p1:v1}
```

## prints {"mode":"copy"}: code

```
s0  ,  s1  {  p0  :  v0  ;  p1  :  v1  }
```
