## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,17] colon[17,18] ident[18,24] whitespace[24,25] ident[25,29] right-curly-bracket[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,30] block[5,30]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="a"
      declarations: Declaration[6,29] name="column-rule" name[6,17] value[18,29]
        value[0]: Ident[18,24] value="medium"
        value[1]: Whitespace[24,25] value=" "
        value[2]: Ident[25,29] value="none"
```

## prints {"mode":"beautify"}: code

```
.p {
  .a {
    column-rule: medium none;
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a{column-rule:none}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{.a{column-rule:none}}
```

## prints {"mode":"copy"}: code

```
.p{.a{column-rule:medium none}}
```
