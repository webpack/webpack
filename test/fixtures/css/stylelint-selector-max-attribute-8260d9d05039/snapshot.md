## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,14] right-square-bracket[14,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[16,18]
    prelude[0]: SimpleBlock[0,15] value="["
      value: Ident[1,14] value="my-other-attr"
    prelude[1]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
[my-other-attr] {
}

```

## prints {"mode":"copy"}: code

```
[my-other-attr] {}
```
