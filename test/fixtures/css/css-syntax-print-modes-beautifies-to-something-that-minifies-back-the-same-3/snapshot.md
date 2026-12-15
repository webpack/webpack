## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,23] colon[23,24] dimension[24,27|24,25|25,27]integer whitespace[27,28] dimension[28,31|28,29|29,31]integer whitespace[31,32] dimension[32,35|32,33|33,35]integer whitespace[35,36] dimension[36,39|36,37|37,39]integer right-curly-bracket[39,40] delim[40,41] ident[41,42] left-curly-bracket[42,43] ident[43,48] colon[48,49] ident[49,52] right-curly-bracket[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: AtRule[0,54] name="media" name[1,6] block[13,54]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules[0]: QualifiedRule[14,40] block[16,40]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,16] value="a"
      declarations: Declaration[17,39] name="margin" name[17,23] value[24,39]
        value[0]: Dimension[24,27] name="px" value=1 integer name[25,27] value[24,25]
        value[1]: Whitespace[27,28] value=" "
        value[2]: Dimension[28,31] name="px" value=2 integer name[29,31] value[28,29]
        value[3]: Whitespace[31,32] value=" "
        value[4]: Dimension[32,35] name="px" value=1 integer name[33,35] value[32,33]
        value[5]: Whitespace[35,36] value=" "
        value[6]: Dimension[36,39] name="px" value=2 integer name[37,39] value[36,37]
    rules[1]: QualifiedRule[40,53] block[42,53]
      prelude[0]: Delim[40,41] value="."
      prelude[1]: Ident[41,42] value="b"
      declarations: Declaration[43,52] name="color" name[43,48] value[49,52]
        value: Ident[49,52] value="red"
```

## prints {"mode":"beautify"}: code

```
@media screen {
  .a {
    margin: 1px 2px 1px 2px;
  }
  .b {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{.a{margin:1px 2px}.b{color:red}}
```

## prints {"mode":"copy"}: code

```
@media screen{.a{margin:1px 2px 1px 2px}.b{color:red}}
```
