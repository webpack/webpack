## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,14] colon[14,15] whitespace[15,16] ident[16,17] whitespace[17,18] ident[18,20] whitespace[20,21] delim[21,22] whitespace[22,23] ident[23,24] right-parenthesis[24,25] left-curly-bracket[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] ident[34,37] right-curly-bracket[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: AtRule[0,39] name="supports" name[1,9] block[25,39]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,25] value="("
      value[0]: Ident[11,14] value="--x"
      value[1]: Colon[14,15] value=":"
      value[2]: Whitespace[15,16] value=" "
      value[3]: Ident[16,17] value="a"
      value[4]: Whitespace[17,18] value=" "
      value[5]: Ident[18,20] value="--"
      value[6]: Whitespace[20,21] value=" "
      value[7]: Delim[21,22] value=">"
      value[8]: Whitespace[22,23] value=" "
      value[9]: Ident[23,24] value="b"
    rules: QualifiedRule[26,38] block[27,38]
      prelude: Ident[26,27] value="a"
      declarations: Declaration[28,37] name="color" name[28,33] value[34,37]
        value: Ident[34,37] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports (--x: a -- > b) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(--x:a -- >b){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports (--x: a -- > b){a{color:red}}
```
