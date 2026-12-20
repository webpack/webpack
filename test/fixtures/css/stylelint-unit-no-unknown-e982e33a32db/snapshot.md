## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,15|12,13|13,15]integer semicolon[15,16] whitespace[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[2,18]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,15] name="margin" name[4,10] value[12,15]
      value: Dimension[12,15] name="em" value=1 integer name[13,15] value[12,13]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 1em;
}

```

## prints {"mode":"minify"}: code

```
a{margin:1em}
```

## prints {"mode":"copy"}: code

```
a { margin: 1em; }
```
