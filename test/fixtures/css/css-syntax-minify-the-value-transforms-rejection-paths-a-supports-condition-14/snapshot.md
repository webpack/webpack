## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] function[10,19|10,18] left-square-bracket[19,20] ident[20,24] delim[24,25] string[25,28|26,27] right-square-bracket[28,29] right-parenthesis[29,30] left-curly-bracket[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,38] colon[38,39] ident[39,42] right-curly-bracket[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: AtRule[0,44] name="supports" name[1,9] block[30,44]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,30] name="selector" name[10,18]
      value: SimpleBlock[19,29] value="["
        value[0]: Ident[20,24] value="href"
        value[1]: Delim[24,25] value="="
        value[2]: String[25,28] value="x" value[26,27]
    rules: QualifiedRule[31,43] block[32,43]
      prelude: Ident[31,32] value="a"
      declarations: Declaration[33,42] name="color" name[33,38] value[39,42]
        value: Ident[39,42] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports selector([href="x"]) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports selector([href="x"]){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports selector([href="x"]){a{color:red}}
```
