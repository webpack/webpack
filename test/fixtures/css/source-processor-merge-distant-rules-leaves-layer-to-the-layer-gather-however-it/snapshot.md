## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] right-curly-bracket[22,23] delim[23,24] ident[24,25] left-curly-bracket[25,26] ident[26,32] colon[32,33] number[33,34]integer right-curly-bracket[34,35] at-keyword[35,41|36,41] whitespace[41,42] ident[42,43] left-curly-bracket[43,44] delim[44,45] ident[45,46] left-curly-bracket[46,47] ident[47,52] colon[52,53] ident[53,57] right-curly-bracket[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules[0]: AtRule[0,23] name="layer" name[1,6] block[8,23]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="L"
    rules: QualifiedRule[9,22] block[11,22]
      prelude[0]: Delim[9,10] value="."
      prelude[1]: Ident[10,11] value="a"
      declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
        value: Ident[18,21] value="red"
  rules[1]: QualifiedRule[23,35] block[25,35]
    prelude[0]: Delim[23,24] value="."
    prelude[1]: Ident[24,25] value="b"
    declarations: Declaration[26,34] name="margin" name[26,32] value[33,34]
      value: Number[33,34] value=0 integer value[33,34]
  rules[2]: AtRule[35,59] name="layer" name[36,41] block[43,59]
    prelude[0]: Whitespace[41,42] value=" "
    prelude[1]: Ident[42,43] value="L"
    rules: QualifiedRule[44,58] block[46,58]
      prelude[0]: Delim[44,45] value="."
      prelude[1]: Ident[45,46] value="c"
      declarations: Declaration[47,57] name="color" name[47,52] value[53,57]
        value: Ident[53,57] value="blue"
```

## prints {"mode":"beautify"}: code

```
@layer L {
  .a {
    color: red;
  }
}
.b {
  margin: 0;
}
@layer L {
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
@layer L{.a{color:red}}.b{margin:0}@layer L{.c{color:blue}}
```
