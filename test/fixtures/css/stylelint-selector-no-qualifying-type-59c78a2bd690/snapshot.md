## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,10] right-square-bracket[10,11] whitespace[11,12] left-square-bracket[12,13] ident[13,16] right-square-bracket[16,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[18,21]
    prelude[0]: SimpleBlock[0,11] value="["
      value: Ident[1,10] value="attribute"
    prelude[1]: Whitespace[11,12] value=" "
    prelude[2]: SimpleBlock[12,17] value="["
      value: Ident[13,16] value="src"
    prelude[3]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
[attribute] [src] {
}

```

## prints {"mode":"copy"}: code

```
[attribute] [src] { }
```
