## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,7] colon[7,8] colon[8,9] ident[9,25] whitespace[25,26] left-curly-bracket[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[26,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,7] value="hover"
    prelude[3]: Colon[7,8] value=":"
    prelude[4]: Colon[8,9] value=":"
    prelude[5]: Ident[9,25] value="-moz-placeholder"
    prelude[6]: Whitespace[25,26] value=" "
```

## prints {"mode":"beautify"}: code

```
a:hover::-moz-placeholder {
}

```

## prints {"mode":"copy"}: code

```
a:hover::-moz-placeholder { }
```
