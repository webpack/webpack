## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] dimension[11,16|11,14|14,16]integer semicolon[16,17] whitespace[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[2,19]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,16] name="width" name[4,9] value[11,16]
      value: Dimension[11,16] name="px" value=320 integer name[14,16] value[11,14]
```

## prints {"mode":"beautify"}: code

```
a {
  width: 320px;
}

```

## prints {"mode":"minify"}: code

```
a{width:320px}
```

## prints {"mode":"copy"}: code

```
a { width: 320px; }
```
