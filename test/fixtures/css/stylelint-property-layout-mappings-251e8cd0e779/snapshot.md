## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] at-keyword[8,17|9,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] ident[20,39] colon[39,40] whitespace[40,41] number[41,42]integer semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: AtRule[0,47] name="page" name[1,5] block[6,47]
    prelude: Whitespace[5,6] value=" "
    rules: AtRule[8,45] name="top-left" name[9,17] block[18,45]
      prelude: Whitespace[17,18] value=" "
      declarations: Declaration[20,42] name="margin-inline-start" name[20,39] value[41,42]
        value: Number[41,42] value=0 integer value[41,42]
```

## prints {"mode":"beautify"}: code

```
@page {
  @top-left {
    margin-inline-start: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@page{@top-left{margin-inline-start:0}}
```

## prints {"mode":"copy"}: code

```
@page { @top-left { margin-inline-start: 0; } }
```
