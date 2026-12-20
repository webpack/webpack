## tokenizes: tokens

```
hash[0,7|1,7]# whitespace[7,8] left-curly-bracket[8,9] whitespace[9,10] delim[10,11] ident[11,21] whitespace[21,22] left-curly-bracket[22,23] whitespace[23,24] ident[24,31] colon[31,32] whitespace[32,33] ident[33,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[8,43]
    prelude[0]: Hash[0,7] value="header" id name[1,7]
    prelude[1]: Whitespace[7,8] value=" "
    rules: QualifiedRule[10,41] block[22,41]
      prelude[0]: Delim[10,11] value="."
      prelude[1]: Ident[11,21] value="navigation"
      prelude[2]: Whitespace[21,22] value=" "
      declarations: Declaration[24,38] name="display" name[24,31] value[33,38]
        value: Ident[33,38] value="block"
```

## prints {"mode":"beautify"}: code

```
#header {
  .navigation {
    display: block;
  }
}

```

## prints {"mode":"minify"}: code

```
#header{.navigation{display:block}}
```

## prints {"mode":"copy"}: code

```
#header { .navigation { display: block; } }
```
