## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] at-keyword[8,17|9,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] ident[20,31] colon[31,32] whitespace[32,33] number[33,34]integer semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: AtRule[0,39] name="page" name[1,5] block[6,39]
    prelude: Whitespace[5,6] value=" "
    rules: AtRule[8,37] name="top-left" name[9,17] block[18,37]
      prelude: Whitespace[17,18] value=" "
      declarations: Declaration[20,34] name="margin-left" name[20,31] value[33,34]
        value: Number[33,34] value=0 integer value[33,34]
```

## prints {"mode":"beautify"}: code

```
@page {
  @top-left {
    margin-left: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@page{@top-left{margin-left:0}}
```

## prints {"mode":"copy"}: code

```
@page { @top-left { margin-left: 0; } }
```
