## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,7] whitespace[7,8] ident[8,10] delim[10,11] ident[11,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[16,19]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,7] value="hover"
    prelude[3]: Whitespace[7,8] value=" "
    prelude[4]: Ident[8,10] value="ul"
    prelude[5]: Delim[10,11] value="."
    prelude[6]: Ident[11,15] value="list"
    prelude[7]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
a:hover ul.list {
}

```

## prints {"mode":"copy"}: code

```
a:hover ul.list { }
```
