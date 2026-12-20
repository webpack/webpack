## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] delim[14,15] ident[15,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,29] right-curly-bracket[29,30] delim[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,39] colon[39,40] number[40,41]integer right-curly-bracket[41,42] delim[42,43] ident[43,47] left-curly-bracket[47,48] ident[48,53] colon[53,54] ident[54,57] right-curly-bracket[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: AtRule[0,59] name="media" name[1,6] block[13,59]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules[0]: QualifiedRule[14,30] block[19,30]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,19] value="aaaa"
      declarations: Declaration[20,29] name="color" name[20,25] value[26,29]
        value: Ident[26,29] value="red"
    rules[1]: QualifiedRule[30,42] block[32,42]
      prelude[0]: Delim[30,31] value="."
      prelude[1]: Ident[31,32] value="b"
      declarations: Declaration[33,41] name="margin" name[33,39] value[40,41]
        value: Number[40,41] value=0 integer value[40,41]
    rules[2]: QualifiedRule[42,58] block[47,58]
      prelude[0]: Delim[42,43] value="."
      prelude[1]: Ident[43,47] value="cccc"
      declarations: Declaration[48,57] name="color" name[48,53] value[54,57]
        value: Ident[54,57] value="red"
```

## prints {"mode":"beautify"}: code

```
@media screen {
  .aaaa {
    color: red;
  }
  .b {
    margin: 0;
  }
  .cccc {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{.aaaa{color:red}.b{margin:0}.cccc{color:red}}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
@media screen{.aaaa,.cccc{color:red}.b{margin:0}}
```

## prints {"mode":"copy"}: code

```
@media screen{.aaaa{color:red}.b{margin:0}.cccc{color:red}}
```
