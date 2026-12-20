## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] ident[10,16] whitespace[16,17] dimension[17,21|17,19|19,21]integer delim[21,22] number[22,23]integer whitespace[23,24] ident[24,31] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="font" name[4,8] value[10,31]
      value[0]: Ident[10,16] value="normal"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Dimension[17,21] name="px" value=16 integer name[19,21] value[17,19]
      value[3]: Delim[21,22] value="/"
      value[4]: Number[22,23] value=3 integer value[22,23]
      value[5]: Whitespace[23,24] value=" "
      value[6]: Ident[24,31] value="cursive"
```

## prints {"mode":"beautify"}: code

```
a {
  font: normal 16px/3 cursive;
}

```

## prints {"mode":"minify"}: code

```
a{font:16px/3 cursive}
```

## prints {"mode":"copy"}: code

```
a { font: normal 16px/3 cursive; }
```
