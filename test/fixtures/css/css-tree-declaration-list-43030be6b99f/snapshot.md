## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,4] ident[4,6] colon[6,7] ident[7,9] whitespace[9,11] semicolon[11,12] whitespace[12,14] ident[14,16] colon[16,17] ident[17,19] whitespace[19,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[4,11] name="p0" name[4,6] value[7,9]
      value: Ident[7,9] value="v0"
    declarations[1]: Declaration[14,21] name="p1" name[14,16] value[17,19]
      value: Ident[17,19] value="v1"
```

## prints {"mode":"beautify"}: code

```
a {
  p0: v0;
  p1: v1;
}

```

## prints {"mode":"minify"}: code

```
a{p0:v0;p1:v1}
```

## prints {"mode":"copy"}: code

```
a{  p0:v0  ;  p1:v1  }
```
