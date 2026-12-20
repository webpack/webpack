## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,17|12,16] dimension[17,22|17,19|19,22]integer delim[22,23] number[23,24]integer right-parenthesis[24,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,25] name="margin" name[4,10] value[12,25]
      value: Function[12,25] name="calc" name[12,16]
        value[0]: Dimension[17,22] name="pix" value=10 integer name[19,22] value[17,19]
        value[1]: Delim[22,23] value="*"
        value[2]: Number[23,24] value=2 integer value[23,24]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: calc(10pix * 2);
}

```

## prints {"mode":"minify"}: code

```
a{margin:20pix}
```

## prints {"mode":"copy"}: code

```
a { margin: calc(10pix*2); }
```
