## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] ident[18,21] whitespace[21,22] left-parenthesis[22,23] dimension[23,26|23,24|24,26]integer delim[26,27] delim[27,28] ident[28,33] delim[33,34] delim[34,35] dimension[35,38|35,36|36,38]integer right-parenthesis[38,39] left-curly-bracket[39,40] ident[40,41] left-curly-bracket[41,42] ident[42,47] colon[47,48] ident[48,51] right-curly-bracket[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: AtRule[0,53] name="media" name[1,6] block[39,53]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: Ident[18,21] value="not"
    prelude[6]: Whitespace[21,22] value=" "
    prelude[7]: SimpleBlock[22,39] value="("
      value[0]: Dimension[23,26] name="px" value=1 integer name[24,26] value[23,24]
      value[1]: Delim[26,27] value="<"
      value[2]: Delim[27,28] value="="
      value[3]: Ident[28,33] value="width"
      value[4]: Delim[33,34] value="<"
      value[5]: Delim[34,35] value="="
      value[6]: Dimension[35,38] name="px" value=2 integer name[36,38] value[35,36]
    rules: QualifiedRule[40,52] block[41,52]
      prelude: Ident[40,41] value="a"
      declarations: Declaration[42,51] name="color" name[42,47] value[48,51]
        value: Ident[48,51] value="red"
```

## prints {"mode":"beautify"}: code

```
@media screen and not (1px<=width<=2px) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen and not (1px<=width<=2px){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
@media screen and not ((min-width:1px) and (max-width:2px)){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media screen and not (1px<=width<=2px){a{color:red}}
```
