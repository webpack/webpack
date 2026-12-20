## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] ident[13,24] whitespace[24,25] comment[25,41|27,39|25,27]/* semicolon[41,42] whitespace[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[2,44]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,41] name="display" name[4,11] value[13,24]
      value: Ident[13,24] value="-webkit-box"
```

## prints {"mode":"beautify"}: code

```
a {
  display: -webkit-box /*-webkit-flex*/;
}

```

## prints {"mode":"minify"}: code

```
a{display:-webkit-box}
```

## prints {"mode":"copy"}: code

```
a { display: -webkit-box /*-webkit-flex*/; }
```
