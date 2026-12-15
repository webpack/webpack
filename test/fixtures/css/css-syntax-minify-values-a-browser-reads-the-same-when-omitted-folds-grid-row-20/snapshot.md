## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,16] whitespace[16,17] number[17,18]integer delim[18,19] number[19,20]integer delim[20,21] ident[21,25] delim[25,26] number[26,28]integer right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="grid-area" name[2,11] value[12,28]
      value[0]: Ident[12,16] value="span"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Number[17,18] value=2 integer value[17,18]
      value[3]: Delim[18,19] value="/"
      value[4]: Number[19,20] value=1 integer value[19,20]
      value[5]: Delim[20,21] value="/"
      value[6]: Ident[21,25] value="auto"
      value[7]: Delim[25,26] value="/"
      value[8]: Number[26,28] value=-1 integer value[26,28]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-area: span 2/1/auto/-1;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:span 2/1/auto/-1}
```

## prints {"mode":"copy"}: code

```
a{grid-area:span 2/1/auto/-1}
```
