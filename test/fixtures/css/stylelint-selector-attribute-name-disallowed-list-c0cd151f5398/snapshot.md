## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,9] right-square-bracket[9,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[11,14]
    prelude[0]: SimpleBlock[0,10] value="["
      value: Ident[1,9] value="disabled"
    prelude[1]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
[disabled] {
}

```

## prints {"mode":"copy"}: code

```
[disabled] { }
```
