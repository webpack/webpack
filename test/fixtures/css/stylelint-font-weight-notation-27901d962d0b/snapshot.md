## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,23] semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,23] name="font-weight" name[4,15] value[17,23]
      value: Ident[17,23] value="bOlDeR"
```

## prints {"mode":"beautify"}: code

```
a {
  font-weight: bolder;
}

```

## prints {"mode":"minify"}: code

```
a{font-weight:bolder}
```

## prints {"mode":"copy"}: code

```
a { font-weight: bOlDeR; }
```
