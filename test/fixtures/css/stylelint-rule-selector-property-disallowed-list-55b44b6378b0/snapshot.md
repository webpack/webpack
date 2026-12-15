## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,9] right-square-bracket[9,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,22] colon[22,23] whitespace[23,24] dimension[24,28|24,25|25,28]integer semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[11,31]
    prelude[0]: SimpleBlock[0,10] value="["
      value: Ident[1,9] value="data-foo"
    prelude[1]: Whitespace[10,11] value=" "
    declarations: Declaration[13,28] name="font-size" name[13,22] value[24,28]
      value: Dimension[24,28] name="rem" value=1 integer name[25,28] value[24,25]
```

## prints {"mode":"beautify"}: code

```
[data-foo] {
  font-size: 1rem;
}

```

## prints {"mode":"minify"}: code

```
[data-foo]{font-size:1rem}
```

## prints {"mode":"copy"}: code

```
[data-foo] { font-size: 1rem; }
```
