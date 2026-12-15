## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] ident[16,19] whitespace[19,20] dimension[20,22|20,21|21,22]integer semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,22] name="transition" name[4,14] value[16,22]
      value[0]: Ident[16,19] value="top"
      value[1]: Whitespace[19,20] value=" "
      value[2]: Dimension[20,22] name="s" value=0 integer name[21,22] value[20,21]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: top 0s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:top}
```

## prints {"mode":"copy"}: code

```
a { transition: top 0s; }
```
