## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] ident[16,33] whitespace[33,34] dimension[34,36|34,35|35,36]integer semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,36] name="transition" name[4,14] value[16,36]
      value[0]: Ident[16,33] value="-Webkit-transform"
      value[1]: Whitespace[33,34] value=" "
      value[2]: Dimension[34,36] name="s" value=2 integer name[35,36] value[34,35]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: -webkit-transform 2s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:-webkit-transform 2s}
```

## prints {"mode":"copy"}: code

```
a { transition: -Webkit-transform 2s; }
```
