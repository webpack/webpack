## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] delim[14,15] ident[15,23] left-curly-bracket[23,24] ident[24,29] colon[29,30] ident[30,33] semicolon[33,34] ident[34,44] colon[44,45] ident[45,49] right-curly-bracket[49,50] at-keyword[50,56|51,56] whitespace[56,57] ident[57,62] left-curly-bracket[62,63] delim[63,64] ident[64,65] left-curly-bracket[65,66] ident[66,71] colon[71,72] hash[72,76|73,76] right-curly-bracket[76,77] right-curly-bracket[77,78] delim[78,79] ident[79,87] left-curly-bracket[87,88] ident[88,93] colon[93,94] ident[94,97] semicolon[97,98] ident[98,108] colon[108,109] ident[109,113] right-curly-bracket[113,114] right-curly-bracket[114,115] end=115
```

## parses: tree

```
Stylesheet[0,115]
  rules: AtRule[0,115] name="media" name[1,6] block[13,115]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules[0]: QualifiedRule[14,50] block[23,50]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,23] value="aaaaaaaa"
      declarations[0]: Declaration[24,33] name="color" name[24,29] value[30,33]
        value: Ident[30,33] value="red"
      declarations[1]: Declaration[34,49] name="background" name[34,44] value[45,49]
        value: Ident[45,49] value="blue"
    rules[1]: AtRule[50,78] name="media" name[51,56] block[62,78]
      prelude[0]: Whitespace[56,57] value=" "
      prelude[1]: Ident[57,62] value="print"
      rules: QualifiedRule[63,77] block[65,77]
        prelude[0]: Delim[63,64] value="."
        prelude[1]: Ident[64,65] value="x"
        declarations: Declaration[66,76] name="color" name[66,71] value[72,76]
          value: Hash[72,76] value="0f0" name[73,76]
    rules[2]: QualifiedRule[78,114] block[87,114]
      prelude[0]: Delim[78,79] value="."
      prelude[1]: Ident[79,87] value="cccccccc"
      declarations[0]: Declaration[88,97] name="color" name[88,93] value[94,97]
        value: Ident[94,97] value="red"
      declarations[1]: Declaration[98,113] name="background" name[98,108] value[109,113]
        value: Ident[109,113] value="blue"
```

## prints {"mode":"beautify"}: code

```
@media screen {
  .aaaaaaaa {
    color: red;
    background: blue;
  }
  @media print {
    .x {
      color: #0f0;
    }
  }
  .cccccccc {
    color: red;
    background: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{.aaaaaaaa{color:red;background:blue}@media print{.x{color:#0f0}}.cccccccc{color:red;background:blue}}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
@media screen{.aaaaaaaa{color:red;background:blue}@media print{.x{color:#0f0}}.cccccccc{color:red;background:blue}}
```

## prints {"mode":"copy"}: code

```
@media screen{.aaaaaaaa{color:red;background:blue}@media print{.x{color:#0f0}}.cccccccc{color:red;background:blue}}
```
