## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] ident[23,26] whitespace[26,27] dimension[27,29|27,28|28,29]integer whitespace[29,30] ident[30,41] semicolon[41,42] whitespace[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[2,44]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,41] name="-webkit-animation" name[4,21] value[23,41]
      value[0]: Ident[23,26] value="foo"
      value[1]: Whitespace[26,27] value=" "
      value[2]: Dimension[27,29] name="s" value=1 integer name[28,29] value[27,28]
      value[3]: Whitespace[29,30] value=" "
      value[4]: Ident[30,41] value="ease-in-out"
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-animation: foo 1s ease-in-out;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-animation:foo 1s ease-in-out}
```

## prints {"mode":"copy"}: code

```
a { -webkit-animation: foo 1s ease-in-out; }
```
