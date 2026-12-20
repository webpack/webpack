## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,10] right-square-bracket[10,11] whitespace[11,12] delim[12,13] whitespace[13,14] ident[14,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[16,19]
    prelude[0]: SimpleBlock[0,11] value="["
      value: Ident[1,10] value="attribute"
    prelude[1]: Whitespace[11,12] value=" "
    prelude[2]: Delim[12,13] value=">"
    prelude[3]: Whitespace[13,14] value=" "
    prelude[4]: Ident[14,15] value="p"
    prelude[5]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
[attribute] > p {
}

```

## prints {"mode":"copy"}: code

```
[attribute] > p { }
```
