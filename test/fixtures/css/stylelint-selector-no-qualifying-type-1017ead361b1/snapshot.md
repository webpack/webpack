## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,10] right-square-bracket[10,11] whitespace[11,12] delim[12,13] whitespace[13,14] left-square-bracket[14,15] ident[15,18] right-square-bracket[18,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[20,23]
    prelude[0]: SimpleBlock[0,11] value="["
      value: Ident[1,10] value="attribute"
    prelude[1]: Whitespace[11,12] value=" "
    prelude[2]: Delim[12,13] value="+"
    prelude[3]: Whitespace[13,14] value=" "
    prelude[4]: SimpleBlock[14,19] value="["
      value: Ident[15,18] value="src"
    prelude[5]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
[attribute] + [src] {
}

```

## prints {"mode":"copy"}: code

```
[attribute] + [src] { }
```
