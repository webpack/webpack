## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] dimension[15,22|15,18|18,22]number semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,22] name="font-size" name[4,13] value[15,22]
      value: Dimension[15,22] name="remm" value=0.5 name[18,22] value[15,18]
```

## prints {"mode":"beautify"}: code

```
a {
  font-size: 0.5remm;
}

```

## prints {"mode":"minify"}: code

```
a{font-size:.5remm}
```

## prints {"mode":"copy"}: code

```
a { font-size: 0.5remm; }
```
