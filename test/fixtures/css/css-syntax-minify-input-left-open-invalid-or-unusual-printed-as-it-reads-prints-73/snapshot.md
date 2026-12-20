## tokenizes: tokens

```
ident[0,1] comma[1,2] semicolon[2,3] ident[3,4] comma[4,5] ident[5,6] left-curly-bracket[6,7] ident[7,8] colon[8,9] number[9,10]integer right-curly-bracket[10,11] ident[11,12] comma[12,13] semicolon[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,17] colon[17,18] number[18,19]integer right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules[0]: QualifiedRule[0,11] block[6,11]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Semicolon[2,3] value=";"
    prelude[3]: Ident[3,4] value="a"
    prelude[4]: Comma[4,5] value=","
    prelude[5]: Ident[5,6] value="b"
    declarations: Declaration[7,10] name="c" name[7,8] value[9,10]
      value: Number[9,10] value=1 integer value[9,10]
  rules[1]: QualifiedRule[11,20] block[15,20]
    prelude[0]: Ident[11,12] value="b"
    prelude[1]: Comma[12,13] value=","
    prelude[2]: Semicolon[13,14] value=";"
    prelude[3]: Ident[14,15] value="b"
    declarations: Declaration[16,19] name="c" name[16,17] value[18,19]
      value: Number[18,19] value=1 integer value[18,19]
```

## prints {"mode":"beautify"}: code

```
b,
;a,
b {
  c: 1;
}
b,
;b {
  c: 1;
}

```

## prints {"mode":"minify"}: code

```
;a,b{c:1};b,b{c:1}
```

## prints {"mode":"copy"}: code

```
b,;a,b{c:1}b,;b{c:1}
```
