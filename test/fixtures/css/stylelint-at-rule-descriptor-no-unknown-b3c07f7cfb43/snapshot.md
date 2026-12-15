## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,20] colon[20,21] whitespace[21,22] dimension[22,25|22,23|23,25]integer whitespace[25,26] dimension[26,29|26,27|27,29]integer semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: AtRule[0,32] name="page" name[1,5] block[6,32]
    prelude: Whitespace[5,6] value=" "
    declarations: Declaration[8,29] name="margin-block" name[8,20] value[22,29]
      value[0]: Dimension[22,25] name="px" value=2 integer name[23,25] value[22,23]
      value[1]: Whitespace[25,26] value=" "
      value[2]: Dimension[26,29] name="px" value=1 integer name[27,29] value[26,27]
```

## prints {"mode":"beautify"}: code

```
@page {
  margin-block: 2px 1px;
}

```

## prints {"mode":"minify"}: code

```
@page{margin-block:2px 1px}
```

## prints {"mode":"copy"}: code

```
@page { margin-block: 2px 1px; }
```
