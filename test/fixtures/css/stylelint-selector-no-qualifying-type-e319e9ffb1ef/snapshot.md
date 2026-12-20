## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,10] right-square-bracket[10,11] comma[11,12] whitespace[12,13] left-square-bracket[13,14] ident[14,17] right-square-bracket[17,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[19,22]
    prelude[0]: SimpleBlock[0,11] value="["
      value: Ident[1,10] value="attribute"
    prelude[1]: Comma[11,12] value=","
    prelude[2]: Whitespace[12,13] value=" "
    prelude[3]: SimpleBlock[13,18] value="["
      value: Ident[14,17] value="src"
    prelude[4]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
[attribute],
[src] {
}

```

## prints {"mode":"copy"}: code

```
[attribute], [src] { }
```
