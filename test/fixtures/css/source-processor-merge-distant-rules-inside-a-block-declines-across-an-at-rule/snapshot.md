## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] delim[14,15] ident[15,23] left-curly-bracket[23,24] ident[24,29] colon[29,30] ident[30,33] semicolon[33,34] ident[34,44] colon[44,45] ident[45,49] right-curly-bracket[49,50] at-keyword[50,60|51,60] whitespace[60,61] ident[61,62] left-curly-bracket[62,63] ident[63,67] left-curly-bracket[67,68] ident[68,73] colon[73,74] hash[74,78|75,78] right-curly-bracket[78,79] right-curly-bracket[79,80] delim[80,81] ident[81,89] left-curly-bracket[89,90] ident[90,95] colon[95,96] ident[96,99] semicolon[99,100] ident[100,110] colon[110,111] ident[111,115] right-curly-bracket[115,116] right-curly-bracket[116,117] end=117
```

## parses: tree

```
Stylesheet[0,117]
  rules: AtRule[0,117] name="media" name[1,6] block[13,117]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules[0]: QualifiedRule[14,50] block[23,50]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,23] value="aaaaaaaa"
      declarations[0]: Declaration[24,33] name="color" name[24,29] value[30,33]
        value: Ident[30,33] value="red"
      declarations[1]: Declaration[34,49] name="background" name[34,44] value[45,49]
        value: Ident[45,49] value="blue"
    rules[1]: AtRule[50,80] name="keyframes" name[51,60] block[62,80]
      prelude[0]: Whitespace[60,61] value=" "
      prelude[1]: Ident[61,62] value="k"
      rules: QualifiedRule[63,79] block[67,79]
        prelude: Ident[63,67] value="from"
        declarations: Declaration[68,78] name="color" name[68,73] value[74,78]
          value: Hash[74,78] value="0f0" name[75,78]
    rules[2]: QualifiedRule[80,116] block[89,116]
      prelude[0]: Delim[80,81] value="."
      prelude[1]: Ident[81,89] value="cccccccc"
      declarations[0]: Declaration[90,99] name="color" name[90,95] value[96,99]
        value: Ident[96,99] value="red"
      declarations[1]: Declaration[100,115] name="background" name[100,110] value[111,115]
        value: Ident[111,115] value="blue"
```

## prints {"mode":"beautify"}: code

```
@media screen {
  .aaaaaaaa {
    color: red;
    background: blue;
  }
  @keyframes k {
    from {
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
@media screen{.aaaaaaaa{color:red;background:blue}@keyframes k{0%{color:#0f0}}.cccccccc{color:red;background:blue}}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
@media screen{.aaaaaaaa{color:red;background:blue}@keyframes k{0%{color:#0f0}}.cccccccc{color:red;background:blue}}
```

## prints {"mode":"copy"}: code

```
@media screen{.aaaaaaaa{color:red;background:blue}@keyframes k{from{color:#0f0}}.cccccccc{color:red;background:blue}}
```
