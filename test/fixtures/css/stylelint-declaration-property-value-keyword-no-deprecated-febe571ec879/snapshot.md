## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,19] colon[19,20] whitespace[20,21] ident[21,24] whitespace[24,25] ident[25,35] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,35] name="scrollbar-color" name[4,19] value[21,35]
      value[0]: Ident[21,24] value="red"
      value[1]: Whitespace[24,25] value=" "
      value[2]: Ident[25,35] value="Background"
```

## prints {"mode":"beautify"}: code

```
a {
  scrollbar-color: red background;
}

```

## prints {"mode":"minify"}: code

```
a{scrollbar-color:red background}
```

## prints {"mode":"copy"}: code

```
a { scrollbar-color: red Background; }
```
