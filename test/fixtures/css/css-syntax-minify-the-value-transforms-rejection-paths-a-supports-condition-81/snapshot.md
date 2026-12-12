## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] function[10,19|10,18] ident[19,20] left-square-bracket[20,21] whitespace[21,22] ident[22,26] whitespace[26,27] delim[27,28] whitespace[28,29] string[29,32|30,31] whitespace[32,33] right-square-bracket[33,34] right-parenthesis[34,35] left-curly-bracket[35,36] ident[36,37] left-curly-bracket[37,38] ident[38,43] colon[43,44] ident[44,47] right-curly-bracket[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: AtRule[0,49] name="supports" name[1,9] block[35,49]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,35] name="selector" name[10,18]
      value[0]: Ident[19,20] value="a"
      value[1]: SimpleBlock[20,34] value="["
        value[0]: Whitespace[21,22] value=" "
        value[1]: Ident[22,26] value="href"
        value[2]: Whitespace[26,27] value=" "
        value[3]: Delim[27,28] value="="
        value[4]: Whitespace[28,29] value=" "
        value[5]: String[29,32] value="x" value[30,31]
        value[6]: Whitespace[32,33] value=" "
    rules: QualifiedRule[36,48] block[37,48]
      prelude: Ident[36,37] value="a"
      declarations: Declaration[38,47] name="color" name[38,43] value[44,47]
        value: Ident[44,47] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports selector(a[href = "x"]) {
  a {
    color: red;
  }
}
```

## prints {"mode":"minify"}: code

```
@supports selector(a[href="x"]){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports selector(a[ href = "x" ]){a{color:red}}
```
