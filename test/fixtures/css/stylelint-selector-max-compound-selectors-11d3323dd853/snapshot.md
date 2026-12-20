## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] comma[3,4] whitespace[4,5] ident[5,6] whitespace[6,7] ident[7,8] delim[8,9] ident[9,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,16] colon[16,17] whitespace[17,18] number[18,19]integer semicolon[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[11,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,3] value="b"
    prelude[3]: Comma[3,4] value=","
    prelude[4]: Whitespace[4,5] value=" "
    prelude[5]: Ident[5,6] value="a"
    prelude[6]: Whitespace[6,7] value=" "
    prelude[7]: Ident[7,8] value="b"
    prelude[8]: Delim[8,9] value="."
    prelude[9]: Ident[9,10] value="c"
    prelude[10]: Whitespace[10,11] value=" "
    declarations: Declaration[13,19] name="top" name[13,16] value[18,19]
      value: Number[18,19] value=0 integer value[18,19]
```

## prints {"mode":"beautify"}: code

```
a b,
a b.c {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a b,a b.c{top:0}
```

## prints {"mode":"copy"}: code

```
a b, a b.c { top: 0; }
```
