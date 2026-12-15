## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,8] right-square-bracket[8,9] whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[10,12]
    prelude[0]: SimpleBlock[0,9] value="["
      value: Ident[1,8] value="my-attr"
    prelude[1]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
[my-attr] {
}

```

## prints {"mode":"copy"}: code

```
[my-attr] {}
```
