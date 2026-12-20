## tokenizes: tokens

```
ident[0,2] comma[2,3] ident[3,5] left-curly-bracket[5,6] ident[6,8] colon[8,9] ident[9,11] semicolon[11,12] ident[12,14] colon[14,15] ident[15,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[5,18]
    prelude[0]: Ident[0,2] value="s0"
    prelude[1]: Comma[2,3] value=","
    prelude[2]: Ident[3,5] value="s1"
    declarations[0]: Declaration[6,11] name="p0" name[6,8] value[9,11]
      value: Ident[9,11] value="v0"
    declarations[1]: Declaration[12,17] name="p1" name[12,14] value[15,17]
      value: Ident[15,17] value="v1"
```

## prints {"mode":"beautify"}: code

```
s0,
s1 {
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
s0,s1{p0:v0;p1:v1}
```
