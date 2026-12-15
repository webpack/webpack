## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] whitespace[23,24] delim[24,25] ident[25,34] right-parenthesis[34,35] left-curly-bracket[35,36] ident[36,37] left-curly-bracket[37,38] ident[38,43] colon[43,44] ident[44,47] right-curly-bracket[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: AtRule[0,49] name="supports" name[1,9] block[35,49]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,35] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
      value[3]: Whitespace[23,24] value=" "
      value[4]: Delim[24,25] value="!"
      value[5]: Ident[25,34] value="important"
    rules: QualifiedRule[36,48] block[37,48]
      prelude: Ident[36,37] value="a"
      declarations: Declaration[38,47] name="color" name[38,43] value[44,47]
        value: Ident[44,47] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid !important) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid!important){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid !important){a{color:red}}
```
