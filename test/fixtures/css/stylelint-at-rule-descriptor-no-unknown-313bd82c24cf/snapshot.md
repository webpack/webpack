## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] at-keyword[8,19|9,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] ident[22,25] colon[25,26] whitespace[26,27] number[27,28]integer semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: AtRule[0,33] name="page" name[1,5] block[6,33]
    prelude: Whitespace[5,6] value=" "
    rules: AtRule[8,31] name="top-center" name[9,19] block[20,31]
      prelude: Whitespace[19,20] value=" "
      declarations: Declaration[22,28] name="bar" name[22,25] value[27,28]
        value: Number[27,28] value=0 integer value[27,28]
```

## prints {"mode":"beautify"}: code

```
@page {
  @top-center {
    bar: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@page{@top-center{bar:0}}
```

## prints {"mode":"copy"}: code

```
@page { @top-center { bar: 0; } }
```
