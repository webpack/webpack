## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,6] right-square-bracket[6,7] whitespace[7,8] left-curly-bracket[8,9] whitespace[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[8,11]
    prelude[0]: SimpleBlock[0,7] value="["
      value: Ident[1,6] value="title"
    prelude[1]: Whitespace[7,8] value=" "
```

## prints {"mode":"beautify"}: code

```
[title] {
}

```

## prints {"mode":"copy"}: code

```
[title] { }
```
