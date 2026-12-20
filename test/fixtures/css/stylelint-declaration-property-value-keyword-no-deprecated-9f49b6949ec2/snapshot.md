## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,19] colon[19,20] whitespace[20,21] ident[21,24] whitespace[24,25] ident[25,30] whitespace[30,31] ident[31,34] whitespace[34,35] ident[35,38] whitespace[38,39] ident[39,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,42] name="text-decoration" name[4,19] value[21,42]
      value[0]: Ident[21,24] value="foo"
      value[1]: Whitespace[24,25] value=" "
      value[2]: Ident[25,30] value="blink"
      value[3]: Whitespace[30,31] value=" "
      value[4]: Ident[31,34] value="bar"
      value[5]: Whitespace[34,35] value=" "
      value[6]: Ident[35,38] value="qux"
      value[7]: Whitespace[38,39] value=" "
      value[8]: Ident[39,42] value="baz"
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration: foo blink bar qux baz;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:foo blink bar qux baz}
```

## prints {"mode":"copy"}: code

```
a { text-decoration: foo blink bar qux baz; }
```
