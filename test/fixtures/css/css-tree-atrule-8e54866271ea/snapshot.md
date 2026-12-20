## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] colon[6,7] ident[7,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] ident[14,20] colon[20,21] whitespace[21,22] dimension[22,25|22,23|23,25]integer semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: AtRule[0,28] name="page" name[1,5] block[12,28]
    prelude[0]: Whitespace[5,6] value=" "
    prelude[1]: Colon[6,7] value=":"
    prelude[2]: Ident[7,11] value="left"
    prelude[3]: Whitespace[11,12] value=" "
    declarations: Declaration[14,25] name="margin" name[14,20] value[22,25]
      value: Dimension[22,25] name="cm" value=5 integer name[23,25] value[22,23]
```

## prints {"mode":"beautify"}: code

```
@page :left {
  margin: 5cm;
}

```

## prints {"mode":"minify"}: code

```
@page :left{margin:5cm}
```

## prints {"mode":"copy"}: code

```
@page :left { margin: 5cm; }
```
