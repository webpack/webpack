## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,7] right-square-bracket[7,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[9,12]
    prelude[0]: SimpleBlock[0,8] value="["
      value: Ident[1,7] value="target"
    prelude[1]: Whitespace[8,9] value=" "
```

## prints {"mode":"beautify"}: code

```
[target] {
}

```

## prints {"mode":"copy"}: code

```
[target] { }
```
