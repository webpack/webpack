## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] at-keyword[5,10|6,10] whitespace[10,11] delim[11,12] ident[12,13] colon[13,14] function[14,18|14,17] colon[18,19] ident[19,24] comma[24,25] whitespace[25,26] colon[26,27] ident[27,32] right-parenthesis[32,33] whitespace[33,34] delim[34,35] whitespace[35,36] left-curly-bracket[36,37] whitespace[37,38] delim[38,39] whitespace[39,40] delim[40,41] ident[41,42] whitespace[42,43] left-curly-bracket[43,44] right-curly-bracket[44,45] whitespace[45,46] right-curly-bracket[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[3,49]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    rules: AtRule[5,47] name="nest" name[6,10] block[36,47]
      prelude[0]: Whitespace[10,11] value=" "
      prelude[1]: Delim[11,12] value="."
      prelude[2]: Ident[12,13] value="b"
      prelude[3]: Colon[13,14] value=":"
      prelude[4]: Function[14,33] name="not" name[14,17]
        value[0]: Colon[18,19] value=":"
        value[1]: Ident[19,24] value="hover"
        value[2]: Comma[24,25] value=","
        value[3]: Whitespace[25,26] value=" "
        value[4]: Colon[26,27] value=":"
        value[5]: Ident[27,32] value="focus"
      prelude[5]: Whitespace[33,34] value=" "
      prelude[6]: Delim[34,35] value="&"
      prelude[7]: Whitespace[35,36] value=" "
      rules: QualifiedRule[38,45] block[43,45]
        prelude[0]: Delim[38,39] value="&"
        prelude[1]: Whitespace[39,40] value=" "
        prelude[2]: Delim[40,41] value="."
        prelude[3]: Ident[41,42] value="c"
        prelude[4]: Whitespace[42,43] value=" "
```

## prints {"mode":"beautify"}: code

```
.a {
  @nest .b:not(:hover, :focus) & {
    & .c {
    }
  }
}

```

## prints {"mode":"minify"}: code

```
.a{@nest .b:not(:hover,:focus) &{}}
```

## prints {"mode":"copy"}: code

```
.a { @nest .b:not(:hover, :focus) & { & .c {} } }
```
