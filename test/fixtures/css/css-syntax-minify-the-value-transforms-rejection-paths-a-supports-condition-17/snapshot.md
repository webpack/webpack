## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] function[10,19|10,18] ident[19,20] colon[20,21] function[21,31|21,30] dimension[31,33|31,32|32,33]integer number[33,35]integer right-parenthesis[35,36] right-parenthesis[36,37] left-curly-bracket[37,38] ident[38,39] left-curly-bracket[39,40] ident[40,45] colon[45,46] ident[46,49] right-curly-bracket[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: AtRule[0,51] name="supports" name[1,9] block[37,51]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,37] name="selector" name[10,18]
      value[0]: Ident[19,20] value="a"
      value[1]: Colon[20,21] value=":"
      value[2]: Function[21,36] name="nth-child" name[21,30]
        value[0]: Dimension[31,33] name="n" value=2 integer name[32,33] value[31,32]
        value[1]: Number[33,35] value=1 integer value[33,35]
    rules: QualifiedRule[38,50] block[39,50]
      prelude: Ident[38,39] value="a"
      declarations: Declaration[40,49] name="color" name[40,45] value[46,49]
        value: Ident[46,49] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports selector(a:nth-child(2n + 1)) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports selector(a:nth-child(2n+1)){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports selector(a:nth-child(2n+1)){a{color:red}}
```
