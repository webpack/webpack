## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,18] colon[18,19] whitespace[19,20] number[20,23]number semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,23] name="-khtml-opacity" name[4,18] value[20,23]
      value: Number[20,23] value=0.5 value[20,23]
```

## prints {"mode":"beautify"}: code

```
a {
  -khtml-opacity: 0.5;
}

```

## prints {"mode":"minify"}: code

```
a{-khtml-opacity:.5}
```

## prints {"mode":"copy"}: code

```
a { -khtml-opacity: 0.5; }
```
