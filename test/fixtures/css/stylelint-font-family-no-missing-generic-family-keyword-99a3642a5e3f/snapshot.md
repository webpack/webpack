## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,16] whitespace[16,17] dimension[17,20|17,18|18,20]integer whitespace[20,21] ident[21,28] whitespace[28,29] ident[29,34] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,34] name="font" name[4,8] value[10,34]
      value[0]: Ident[10,16] value="normal"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Dimension[17,20] name="em" value=1 integer name[18,20] value[17,18]
      value[3]: Whitespace[20,21] value=" "
      value[4]: Ident[21,28] value="oblique"
      value[5]: Whitespace[28,29] value=" "
      value[6]: Ident[29,34] value="emoji"
```

## prints {"mode":"beautify"}: code

```
a {
  font: normal 1em oblique emoji;
}

```

## prints {"mode":"minify"}: code

```
a{font:1em oblique emoji}
```

## prints {"mode":"copy"}: code

```
a { font: normal 1em oblique emoji; }
```
