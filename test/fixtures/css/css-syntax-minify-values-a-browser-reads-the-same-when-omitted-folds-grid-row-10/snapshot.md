## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,16] whitespace[16,17] ident[17,18] delim[18,19] ident[19,23] whitespace[23,24] number[24,25]integer delim[25,26] ident[26,30] delim[30,31] number[31,32]integer right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="grid-area" name[2,11] value[12,32]
      value[0]: Ident[12,16] value="span"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,18] value="a"
      value[3]: Delim[18,19] value="/"
      value[4]: Ident[19,23] value="span"
      value[5]: Whitespace[23,24] value=" "
      value[6]: Number[24,25] value=2 integer value[24,25]
      value[7]: Delim[25,26] value="/"
      value[8]: Ident[26,30] value="auto"
      value[9]: Delim[30,31] value="/"
      value[10]: Number[31,32] value=3 integer value[31,32]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-area: span a/span 2/auto/3;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:span a/span 2/auto/3}
```

## prints {"mode":"copy"}: code

```
a{grid-area:span a/span 2/auto/3}
```
