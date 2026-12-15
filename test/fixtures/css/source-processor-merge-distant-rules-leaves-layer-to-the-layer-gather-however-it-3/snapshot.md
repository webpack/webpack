## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] right-curly-bracket[25,26] delim[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,35] colon[35,36] number[36,37]integer right-curly-bracket[37,38] at-keyword[38,47|39,47] whitespace[47,48] ident[48,49] left-curly-bracket[49,50] delim[50,51] ident[51,52] left-curly-bracket[52,53] ident[53,58] colon[58,59] ident[59,63] right-curly-bracket[63,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules[0]: AtRule[0,26] name="layer" name[1,9] block[11,26]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,11] value="L"
    rules: QualifiedRule[12,25] block[14,25]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="a"
      declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
        value: Ident[21,24] value="red"
  rules[1]: QualifiedRule[26,38] block[28,38]
    prelude[0]: Delim[26,27] value="."
    prelude[1]: Ident[27,28] value="b"
    declarations: Declaration[29,37] name="margin" name[29,35] value[36,37]
      value: Number[36,37] value=0 integer value[36,37]
  rules[2]: AtRule[38,65] name="layer" name[39,47] block[49,65]
    prelude[0]: Whitespace[47,48] value=" "
    prelude[1]: Ident[48,49] value="L"
    rules: QualifiedRule[50,64] block[52,64]
      prelude[0]: Delim[50,51] value="."
      prelude[1]: Ident[51,52] value="c"
      declarations: Declaration[53,63] name="color" name[53,58] value[59,63]
        value: Ident[59,63] value="blue"
```

## prints {"mode":"beautify"}: code

```
@\6c ayer L {
  .a {
    color: red;
  }
}
.b {
  margin: 0;
}
@\6c ayer L {
  .c {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer L{.a{color:red}.c{color:blue}}.b{margin:0}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
@layer L{.a{color:red}.c{color:blue}}.b{margin:0}
```

## prints {"mode":"copy"}: code

```
@\6c ayer L{.a{color:red}}.b{margin:0}@\6c ayer L{.c{color:blue}}
```
