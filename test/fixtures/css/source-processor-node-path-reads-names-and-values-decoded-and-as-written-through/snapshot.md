## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,21] colon[21,22] ident[22,25] semicolon[25,26] ident[26,33] colon[33,34] string[34,41|35,40] right-curly-bracket[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: AtRule[0,43] name="media" name[1,9] block[11,43]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,11] value="x"
    rules: QualifiedRule[12,42] block[13,42]
      prelude: Ident[12,13] value="a"
      declarations[0]: Declaration[14,25] name="color" name[14,21] value[22,25]
        value: Ident[22,25] value="red"
      declarations[1]: Declaration[26,41] name="content" name[26,33] value[34,41]
        value: String[34,41] value="Ab" value[35,40]
```

## prints {"mode":"beautify"}: code

```
@m\65 dia x {
  a {
    co\6cor: red;
    content: "\41 b";
  }
}

```

## prints {"mode":"minify"}: code

```
@media x{a{color:red;content:"\41 b"}}
```

## prints {"mode":"copy"}: code

```
@m\65 dia x{a{co\6cor:red;content:"\41 b"}}
```
