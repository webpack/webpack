## tokenizes: tokens

```
delim[0,1] ident[1,7] whitespace[7,8] left-curly-bracket[8,9] whitespace[9,10] ident[10,16] colon[16,17] whitespace[17,18] dimension[18,22|18,20|20,22]integer semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[8,25]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,7] value="a10rem"
    prelude[2]: Whitespace[7,8] value=" "
    declarations: Declaration[10,22] name="margin" name[10,16] value[18,22]
      value: Dimension[18,22] name="em" value=10 integer name[20,22] value[18,20]
```

## prints {"mode":"beautify"}: code

```
.a10rem {
  margin: 10em;
}

```

## prints {"mode":"minify"}: code

```
.a10rem{margin:10em}
```

## prints {"mode":"copy"}: code

```
.a10rem { margin: 10em; }
```
