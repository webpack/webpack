## tokenizes: tokens

```
delim[0,1] colon[1,2] colon[2,3] ident[3,4] whitespace[4,5] left-curly-bracket[5,6] right-curly-bracket[6,7] semicolon[7,8] whitespace[8,9] ident[9,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules[0]: QualifiedRule[0,7] block[5,7]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,4] value="a"
    prelude[4]: Whitespace[4,5] value=" "
  rules[1]: QualifiedRule[7,13] block[11,13]
    prelude[0]: Semicolon[7,8] value=";"
    prelude[1]: Whitespace[8,9] value=" "
    prelude[2]: Ident[9,10] value="a"
    prelude[3]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
*::a {
}
; a {
}

```

## prints {"mode":"copy"}: code

```
*::a {}; a {}
```
