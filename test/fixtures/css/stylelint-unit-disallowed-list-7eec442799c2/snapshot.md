## tokenizes: tokens

```
ident[0,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,14] colon[14,15] whitespace[15,16] dimension[16,20|16,18|18,20]integer semicolon[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[6,23]
    prelude[0]: Ident[0,5] value="a10px"
    prelude[1]: Whitespace[5,6] value=" "
    declarations: Declaration[8,20] name="margin" name[8,14] value[16,20]
      value: Dimension[16,20] name="em" value=10 integer name[18,20] value[16,18]
```

## prints {"mode":"beautify"}: code

```
a10px {
  margin: 10em;
}

```

## prints {"mode":"minify"}: code

```
a10px{margin:10em}
```

## prints {"mode":"copy"}: code

```
a10px { margin: 10em; }
```
