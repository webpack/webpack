## tokenizes: tokens

```
comment[0,38|2,36|0,2]/* whitespace[38,39] ident[39,40] whitespace[40,41] left-curly-bracket[41,42] whitespace[42,45] ident[45,50] colon[50,51] whitespace[51,52] ident[52,55] semicolon[55,56] whitespace[56,57] right-curly-bracket[57,58] whitespace[58,59] end=59
```

## parses: tree

```
Stylesheet[38,59]
  rules: QualifiedRule[39,58] block[41,58]
    prelude[0]: Ident[39,40] value="a"
    prelude[1]: Whitespace[40,41] value=" "
    declarations: Declaration[45,55] name="color" name[45,50] value[52,55]
      value: Ident[52,55] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
a{color:red}
```

## prints {"mode":"copy"}: code

```
/* stylelint-disable block-no-empty */
a {
  color: red;
}

```
