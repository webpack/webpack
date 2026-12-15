## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,10] right-square-bracket[10,11] comma[11,12] whitespace[12,13] ident[13,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[15,18]
    prelude[0]: SimpleBlock[0,11] value="["
      value: Ident[1,10] value="attribute"
    prelude[1]: Comma[11,12] value=","
    prelude[2]: Whitespace[12,13] value=" "
    prelude[3]: Ident[13,14] value="p"
    prelude[4]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
[attribute],
p {
}

```

## prints {"mode":"copy"}: code

```
[attribute], p { }
```
