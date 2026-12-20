## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] at-keyword[8,19|9,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] ident[22,29] colon[29,30] whitespace[30,31] ident[31,35] whitespace[35,36] right-curly-bracket[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: AtRule[0,39] name="page" name[1,5] block[6,39]
    prelude: Whitespace[5,6] value=" "
    rules: AtRule[8,37] name="top-center" name[9,19] block[20,37]
      prelude: Whitespace[19,20] value=" "
      declarations: Declaration[22,36] name="content" name[22,29] value[31,35]
        value: Ident[31,35] value="none"
```

## prints {"mode":"beautify"}: code

```
@page {
  @top-center {
    content: none;
  }
}

```

## prints {"mode":"minify"}: code

```
@page{@top-center{content:none}}
```

## prints {"mode":"copy"}: code

```
@page { @top-center { content: none } }
```
