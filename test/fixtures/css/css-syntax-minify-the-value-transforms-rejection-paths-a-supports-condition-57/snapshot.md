## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] whitespace[23,24] delim[24,25] whitespace[25,26] ident[26,35] right-parenthesis[35,36] left-curly-bracket[36,37] ident[37,38] left-curly-bracket[38,39] ident[39,44] colon[44,45] ident[45,48] right-curly-bracket[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: AtRule[0,50] name="supports" name[1,9] block[36,50]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,36] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
      value[3]: Whitespace[23,24] value=" "
      value[4]: Delim[24,25] value="!"
      value[5]: Whitespace[25,26] value=" "
      value[6]: Ident[26,35] value="important"
    rules: QualifiedRule[37,49] block[38,49]
      prelude: Ident[37,38] value="a"
      declarations: Declaration[39,48] name="color" name[39,44] value[45,48]
        value: Ident[45,48] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid ! important) {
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
@supports (display:grid ! important){a{color:red}}
```
