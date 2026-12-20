## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] whitespace[5,6] delim[6,7] whitespace[7,8] ident[8,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] delim[12,13] whitespace[13,14] delim[14,15] whitespace[15,16] ident[16,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] at-keyword[20,26|21,26] whitespace[26,27] ident[27,32] whitespace[32,33] left-curly-bracket[33,34] whitespace[34,35] ident[35,40] colon[40,41] whitespace[41,42] ident[42,46] semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] right-curly-bracket[49,50] right-curly-bracket[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,51] block[10,51]
      prelude[0]: Delim[4,5] value="&"
      prelude[1]: Whitespace[5,6] value=" "
      prelude[2]: Delim[6,7] value=">"
      prelude[3]: Whitespace[7,8] value=" "
      prelude[4]: Ident[8,9] value="b"
      prelude[5]: Whitespace[9,10] value=" "
      rules: QualifiedRule[12,50] block[18,50]
        prelude[0]: Delim[12,13] value="&"
        prelude[1]: Whitespace[13,14] value=" "
        prelude[2]: Delim[14,15] value=">"
        prelude[3]: Whitespace[15,16] value=" "
        prelude[4]: Ident[16,17] value="c"
        prelude[5]: Whitespace[17,18] value=" "
        rules: AtRule[20,49] name="media" name[21,26] block[33,49]
          prelude[0]: Whitespace[26,27] value=" "
          prelude[1]: Ident[27,32] value="print"
          prelude[2]: Whitespace[32,33] value=" "
          declarations: Declaration[35,46] name="color" name[35,40] value[42,46]
            value: Ident[42,46] value="pink"
```

## prints {"mode":"beautify"}: code

```
a {
  & > b {
    & > c {
      @media print {
        color: pink;
      }
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{&>b{&>c{@media print{color:pink}}}}
```

## prints {"mode":"copy"}: code

```
a { & > b { & > c { @media print { color: pink; }}}}
```
