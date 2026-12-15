## tokenizes: tokens

```
ident[0,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,9] ident[9,11] colon[11,12] whitespace[12,13] ident[13,15] whitespace[15,16] right-curly-bracket[16,17] whitespace[17,19] ident[19,21] whitespace[21,22] left-curly-bracket[22,23] whitespace[23,28] ident[28,30] colon[30,31] whitespace[31,32] ident[32,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules[0]: QualifiedRule[0,17] block[3,17]
    prelude[0]: Ident[0,2] value="s0"
    prelude[1]: Whitespace[2,3] value=" "
    declarations: Declaration[9,16] name="p0" name[9,11] value[13,15]
      value: Ident[13,15] value="v0"
  rules[1]: QualifiedRule[19,36] block[22,36]
    prelude[0]: Ident[19,21] value="s1"
    prelude[1]: Whitespace[21,22] value=" "
    declarations: Declaration[28,35] name="p1" name[28,30] value[32,34]
      value: Ident[32,34] value="v1"
```

## prints {"mode":"beautify"}: code

```
s0 {
  p0: v0;
}

s1 {
  p1: v1;
}

```

## prints {"mode":"minify"}: code

```
s0{p0:v0}s1{p1:v1}
```

## prints {"mode":"copy"}: code

```
s0 {
    p0: v0
}

s1 {
    p1: v1
}
```
