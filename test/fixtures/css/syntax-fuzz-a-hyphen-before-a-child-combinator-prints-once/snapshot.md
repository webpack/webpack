## tokenizes: tokens

```
delim[0,1] whitespace[1,2] delim[2,3] ident[3,4] left-curly-bracket[4,5] ident[5,6] colon[6,7] ident[7,8] right-curly-bracket[8,9] whitespace[9,10] ident[10,12] whitespace[12,13] delim[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,17] colon[17,18] ident[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules[0]: QualifiedRule[0,9] block[4,9]
    prelude[0]: Delim[0,1] value="-"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Delim[2,3] value=">"
    prelude[3]: Ident[3,4] value="b"
    declarations: Declaration[5,8] name="c" name[5,6] value[7,8]
      value: Ident[7,8] value="d"
  rules[1]: QualifiedRule[10,20] block[15,20]
    prelude[0]: Ident[10,12] value="--"
    prelude[1]: Whitespace[12,13] value=" "
    prelude[2]: Delim[13,14] value=">"
    prelude[3]: Ident[14,15] value="b"
    declarations: Declaration[16,19] name="c" name[16,17] value[18,19]
      value: Ident[18,19] value="d"
```

## prints {"mode":"beautify"}: code

```
- > b {
  c: d;
}
-- > b {
  c: d;
}

```

## prints {"mode":"minify"}: code

```
->b{c:d}-- >b{c:d}
```

## prints {"mode":"copy"}: code

```
- >b{c:d}
-- >b{c:d}
```
