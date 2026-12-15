## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] dimension[16,20|16,18|18,20]integer semicolon[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[2,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,20] name="margin10px" name[4,14] value[16,20]
      value: Dimension[16,20] name="em" value=10 integer name[18,20] value[16,18]
```

## prints {"mode":"beautify"}: code

```
a {
  margin10px: 10em;
}

```

## prints {"mode":"minify"}: code

```
a{margin10px:10em}
```

## prints {"mode":"copy"}: code

```
a { margin10px: 10em; }
```
