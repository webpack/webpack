## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,29] whitespace[29,30] dimension[30,35|30,33|33,35]integer whitespace[35,36] ident[36,40] semicolon[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,40] name="animation" name[4,13] value[15,40]
      value[0]: Ident[15,29] value="animation-name"
      value[1]: Whitespace[29,30] value=" "
      value[2]: Dimension[30,35] name="ms" value=300 integer name[33,35] value[30,33]
      value[3]: Whitespace[35,36] value=" "
      value[4]: Ident[36,40] value="ease"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: animation-name 300ms ease;
}

```

## prints {"mode":"minify"}: code

```
a{animation:animation-name.3s}
```

## prints {"mode":"copy"}: code

```
a { animation: animation-name 300ms ease; }
```
