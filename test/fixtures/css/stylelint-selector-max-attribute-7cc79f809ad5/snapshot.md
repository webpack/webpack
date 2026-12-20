## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,12] right-square-bracket[12,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[14,16]
    prelude[0]: SimpleBlock[0,13] value="["
      value: Ident[1,12] value="not-my-attr"
    prelude[1]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
[not-my-attr] {
}

```

## prints {"mode":"copy"}: code

```
[not-my-attr] {}
```
