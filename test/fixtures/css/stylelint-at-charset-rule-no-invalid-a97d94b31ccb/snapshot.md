## tokenizes: tokens

```
comment[0,23|2,21|0,2]/* whitespace[23,24] ident[24,25] whitespace[25,26] left-curly-bracket[26,27] whitespace[27,28] ident[28,33] colon[33,34] whitespace[34,35] ident[35,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[23,41]
  rules: QualifiedRule[24,41] block[26,41]
    prelude[0]: Ident[24,25] value="a"
    prelude[1]: Whitespace[25,26] value=" "
    declarations: Declaration[28,38] name="color" name[28,33] value[35,38]
      value: Ident[35,38] value="red"
```

## prints {"mode":"beautify"}: code

```
/* @charset 'utf-8'; */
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
/* @charset 'utf-8'; */
a { color: red; }
```
