## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] colon[6,7] ident[7,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] ident[14,25] colon[25,26] whitespace[26,27] dimension[27,30|27,28|28,30]integer semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: AtRule[0,33] name="page" name[1,5] block[12,33]
    prelude[0]: Whitespace[5,6] value=" "
    prelude[1]: Colon[6,7] value=":"
    prelude[2]: Ident[7,11] value="left"
    prelude[3]: Whitespace[11,12] value=" "
    declarations: Declaration[14,30] name="margin-left" name[14,25] value[27,30]
      value: Dimension[27,30] name="cm" value=4 integer name[28,30] value[27,28]
```

## prints {"mode":"beautify"}: code

```
@page :left {
  margin-left: 4cm;
}

```

## prints {"mode":"minify"}: code

```
@page :left{margin-left:4cm}
```

## prints {"mode":"copy"}: code

```
@page :left { margin-left: 4cm; }
```
