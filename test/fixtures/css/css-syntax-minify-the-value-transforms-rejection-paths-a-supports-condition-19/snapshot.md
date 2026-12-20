## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] function[10,19|10,18] ident[19,20] colon[20,21] function[21,33|21,32] ident[33,36] right-parenthesis[36,37] right-parenthesis[37,38] left-curly-bracket[38,39] ident[39,40] left-curly-bracket[40,41] ident[41,46] colon[46,47] ident[47,50] right-curly-bracket[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: AtRule[0,52] name="supports" name[1,9] block[38,52]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,38] name="selector" name[10,18]
      value[0]: Ident[19,20] value="a"
      value[1]: Colon[20,21] value=":"
      value[2]: Function[21,37] name="nth-of-type" name[21,32]
        value: Ident[33,36] value="odd"
    rules: QualifiedRule[39,51] block[40,51]
      prelude: Ident[39,40] value="a"
      declarations: Declaration[41,50] name="color" name[41,46] value[47,50]
        value: Ident[47,50] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports selector(a:nth-of-type(odd)) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports selector(a:nth-of-type(odd)){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports selector(a:nth-of-type(odd)){a{color:red}}
```
