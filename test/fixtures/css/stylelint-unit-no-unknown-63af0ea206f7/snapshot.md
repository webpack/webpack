## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,17|12,16] number[17,18]integer delim[18,19] dimension[19,24|19,21|21,24]integer right-parenthesis[24,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,25] name="margin" name[4,10] value[12,25]
      value: Function[12,25] name="calc" name[12,16]
        value[0]: Number[17,18] value=2 integer value[17,18]
        value[1]: Delim[18,19] value="*"
        value[2]: Dimension[19,24] name="pix" value=10 integer name[21,24] value[19,21]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: calc(2 * 10pix);
}

```

## prints {"mode":"minify"}: code

```
a{margin:20pix}
```

## prints {"mode":"copy"}: code

```
a { margin: calc(2*10pix); }
```
