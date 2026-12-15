## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-parenthesis[11,12] ident[12,21] colon[21,22] whitespace[22,23] dimension[23,28|23,26|26,28]integer right-parenthesis[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: AtRule[0,29] name="CONTAINER" name[1,10]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: SimpleBlock[11,29] value="("
      value[0]: Ident[12,21] value="min-width"
      value[1]: Colon[21,22] value=":"
      value[2]: Whitespace[22,23] value=" "
      value[3]: Dimension[23,28] name="px" value=500 integer name[26,28] value[23,26]
```

## prints {"mode":"beautify"}: code

```
@container (min-width: 500px);

```

## prints {"mode":"minify"}: code

```
@container(width>=500px);
```

## prints {"mode":"copy"}: code

```
@CONTAINER (min-width: 500px)
```
