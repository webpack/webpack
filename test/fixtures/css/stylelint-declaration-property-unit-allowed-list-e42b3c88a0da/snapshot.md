## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] number[12,13]integer whitespace[13,14] dimension[14,18|14,16|16,18]integer semicolon[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[2,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,18] name="margin" name[4,10] value[12,18]
      value[0]: Number[12,13] value=0 integer value[12,13]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,18] name="em" value=10 integer name[16,18] value[14,16]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 0 10em;
}

```

## prints {"mode":"minify"}: code

```
a{margin:0 10em}
```

## prints {"mode":"copy"}: code

```
a { margin: 0 10em; }
```
