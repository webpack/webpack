## tokenizes: tokens

```
at-keyword[0,6|1,6] left-curly-bracket[6,7] hash[7,9|8,9]# left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,20] right-curly-bracket[20,21] right-curly-bracket[21,22] at-keyword[22,28|23,28] left-curly-bracket[28,29] delim[29,30] ident[30,31] left-curly-bracket[31,32] ident[32,37] colon[37,38] ident[38,41] right-curly-bracket[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules[0]: AtRule[0,22] name="layer" name[1,6] block[6,22]
    rules: QualifiedRule[7,21] block[9,21]
      prelude: Hash[7,9] value="i" id name[8,9]
      declarations: Declaration[10,20] name="color" name[10,15] value[16,20]
        value: Ident[16,20] value="blue"
  rules[1]: AtRule[22,43] name="layer" name[23,28] block[28,43]
    rules: QualifiedRule[29,42] block[31,42]
      prelude[0]: Delim[29,30] value="."
      prelude[1]: Ident[30,31] value="c"
      declarations: Declaration[32,41] name="color" name[32,37] value[38,41]
        value: Ident[38,41] value="red"
```

## prints {"mode":"beautify"}: code

```
@layer {
  #i {
    color: blue;
  }
}
@layer {
  .c {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer{#i{color:blue}}@layer{.c{color:red}}
```

## prints {"mode":"copy"}: code

```
@layer{#i{color:blue}}@layer{.c{color:red}}
```
