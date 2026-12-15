## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,7] whitespace[7,8] left-square-bracket[8,9] ident[9,18] right-square-bracket[18,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[20,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,7] value="hover"
    prelude[3]: Whitespace[7,8] value=" "
    prelude[4]: SimpleBlock[8,19] value="["
      value: Ident[9,18] value="attribute"
    prelude[5]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
a:hover [attribute] {
}

```

## prints {"mode":"copy"}: code

```
a:hover [attribute] { }
```
