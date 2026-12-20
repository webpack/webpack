## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,6] right-square-bracket[6,7] whitespace[7,8] left-curly-bracket[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[8,10]
    prelude[0]: SimpleBlock[0,7] value="["
      value: Ident[1,6] value="value"
    prelude[1]: Whitespace[7,8] value=" "
```

## prints {"mode":"beautify"}: code

```
[value] {
}

```

## prints {"mode":"copy"}: code

```
[value] {}
```
