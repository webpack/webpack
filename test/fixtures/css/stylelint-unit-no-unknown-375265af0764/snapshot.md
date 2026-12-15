## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] dimension[15,21|15,17|17,21]number semicolon[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[2,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,21] name="font-size" name[4,13] value[15,21]
      value: Dimension[15,21] name="remm" value=0.5 name[17,21] value[15,17]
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
a { font-size: .5remm; }
```
