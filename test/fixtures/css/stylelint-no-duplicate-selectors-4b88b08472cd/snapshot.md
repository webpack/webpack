## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,7] colon[7,8] ident[8,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] whitespace[16,17] ident[17,18] colon[18,19] ident[19,24] colon[24,25] ident[25,30] whitespace[30,31] left-curly-bracket[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules[0]: QualifiedRule[0,16] block[14,16]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,7] value="hover"
    prelude[3]: Colon[7,8] value=":"
    prelude[4]: Ident[8,13] value="focus"
    prelude[5]: Whitespace[13,14] value=" "
  rules[1]: QualifiedRule[17,33] block[31,33]
    prelude[0]: Ident[17,18] value="a"
    prelude[1]: Colon[18,19] value=":"
    prelude[2]: Ident[19,24] value="focus"
    prelude[3]: Colon[24,25] value=":"
    prelude[4]: Ident[25,30] value="hover"
    prelude[5]: Whitespace[30,31] value=" "
```

## prints {"mode":"beautify"}: code

```
a:hover:focus {
}
a:focus:hover {
}

```

## prints {"mode":"copy"}: code

```
a:hover:focus {} a:focus:hover {}
```
