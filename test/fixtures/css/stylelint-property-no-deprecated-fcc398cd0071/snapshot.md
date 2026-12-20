## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] ident[23,29] whitespace[29,30] comment[30,39|32,37|30,32]/* semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,39] name="page-break-before" name[4,21] value[23,29]
      value: Ident[23,29] value="always"
```

## prints {"mode":"beautify"}: code

```
a {
  page-break-before: always /* foo */;
}

```

## prints {"mode":"minify"}: code

```
a{page-break-before:always}
```

## prints {"mode":"copy"}: code

```
a { page-break-before: always /* foo */; }
```
