## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] number[12,13]integer whitespace[13,14] dimension[14,19|14,16|16,19]integer semicolon[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[2,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,19] name="margin" name[4,10] value[12,19]
      value[0]: Number[12,13] value=0 integer value[12,13]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,19] name="rem" value=20 integer name[16,19] value[14,16]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 0 20rem;
}

```

## prints {"mode":"minify"}: code

```
a{margin:0 20rem}
```

## prints {"mode":"copy"}: code

```
a { margin: 0 20rem; }
```
