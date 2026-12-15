## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] whitespace[5,6] delim[6,7] whitespace[7,8] ident[8,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] at-keyword[12,18|13,18] whitespace[18,19] ident[19,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,27] ident[27,32] colon[32,33] whitespace[33,34] ident[34,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] right-curly-bracket[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,42] block[10,42]
      prelude[0]: Delim[4,5] value="&"
      prelude[1]: Whitespace[5,6] value=" "
      prelude[2]: Delim[6,7] value=">"
      prelude[3]: Whitespace[7,8] value=" "
      prelude[4]: Ident[8,9] value="b"
      prelude[5]: Whitespace[9,10] value=" "
      rules: AtRule[12,41] name="media" name[13,18] block[25,41]
        prelude[0]: Whitespace[18,19] value=" "
        prelude[1]: Ident[19,24] value="print"
        prelude[2]: Whitespace[24,25] value=" "
        declarations: Declaration[27,38] name="color" name[27,32] value[34,38]
          value: Ident[34,38] value="pink"
```

## prints {"mode":"beautify"}: code

```
a {
  & > b {
    @media print {
      color: pink;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{&>b{@media print{color:pink}}}
```

## prints {"mode":"copy"}: code

```
a { & > b { @media print { color: pink; }}}
```
