## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] dimension[15,18|15,16|16,18]integer semicolon[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[2,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,18] name="font-size" name[4,13] value[15,18]
      value: Dimension[15,18] name="em" value=1 integer name[16,18] value[15,16]
```

## prints {"mode":"beautify"}: code

```
a {
  font-size: 1em;
}

```

## prints {"mode":"minify"}: code

```
a{font-size:1em}
```

## prints {"mode":"copy"}: code

```
a { font-size: 1em; }
```
