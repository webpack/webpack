## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,14] colon[14,15] whitespace[15,16] number[16,17]integer whitespace[17,18] dimension[18,21|18,19|19,21]integer semicolon[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: AtRule[0,24] name="page" name[1,5] block[6,24]
    prelude: Whitespace[5,6] value=" "
    declarations: Declaration[8,21] name="margin" name[8,14] value[16,21]
      value[0]: Number[16,17] value=0 integer value[16,17]
      value[1]: Whitespace[17,18] value=" "
      value[2]: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
```

## prints {"mode":"beautify"}: code

```
@page {
  margin: 0 1px;
}

```

## prints {"mode":"minify"}: code

```
@page{margin:0 1px}
```

## prints {"mode":"copy"}: code

```
@page { margin: 0 1px; }
```
