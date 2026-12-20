## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,11] colon[11,12] whitespace[12,13] number[13,14]integer semicolon[14,15] whitespace[15,16] at-keyword[16,27|17,27] whitespace[27,28] left-curly-bracket[28,29] whitespace[29,30] ident[30,33] colon[33,34] whitespace[34,35] number[35,36]integer semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="page" name[1,5] block[6,41]
    prelude: Whitespace[5,6] value=" "
    declarations: Declaration[8,14] name="foo" name[8,11] value[13,14]
      value: Number[13,14] value=0 integer value[13,14]
    rules: AtRule[16,39] name="top-center" name[17,27] block[28,39]
      prelude: Whitespace[27,28] value=" "
      declarations: Declaration[30,36] name="bar" name[30,33] value[35,36]
        value: Number[35,36] value=0 integer value[35,36]
```

## prints {"mode":"beautify"}: code

```
@page {
  foo: 0;
  @top-center {
    bar: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@page{foo:0;@top-center{bar:0}}
```

## prints {"mode":"copy"}: code

```
@page { foo: 0; @top-center { bar: 0; } }
```
