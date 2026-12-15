## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] ident[18,23] semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,23] name="displayblock" name[4,16] value[18,23]
      value: Ident[18,23] value="BLOCK"
```

## prints {"mode":"beautify"}: code

```
a {
  displayblock: BLOCK;
}

```

## prints {"mode":"minify"}: code

```
a{displayblock:BLOCK}
```

## prints {"mode":"copy"}: code

```
a { displayblock: BLOCK; }
```
