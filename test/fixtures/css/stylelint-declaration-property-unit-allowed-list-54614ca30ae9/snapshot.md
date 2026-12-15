## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] ident[23,37] whitespace[37,38] dimension[38,43|38,41|41,43]integer whitespace[43,44] ident[44,48] semicolon[48,49] whitespace[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[2,51]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,48] name="-webkit-animation" name[4,21] value[23,48]
      value[0]: Ident[23,37] value="animation-name"
      value[1]: Whitespace[37,38] value=" "
      value[2]: Dimension[38,43] name="ms" value=300 integer name[41,43] value[38,41]
      value[3]: Whitespace[43,44] value=" "
      value[4]: Ident[44,48] value="ease"
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-animation: animation-name 300ms ease;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-animation:animation-name.3s}
```

## prints {"mode":"copy"}: code

```
a { -webkit-animation: animation-name 300ms ease; }
```
