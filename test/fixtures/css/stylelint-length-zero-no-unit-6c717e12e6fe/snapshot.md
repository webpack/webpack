## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,22] colon[22,23] whitespace[23,24] dimension[24,28|24,26|26,28]integer whitespace[28,29] dimension[29,32|29,30|30,32]integer whitespace[32,33] dimension[33,36|33,34|34,36]integer semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] semicolon[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,36] name="grid-template-rows" name[4,22] value[24,36]
      value[0]: Dimension[24,28] name="px" value=40 integer name[26,28] value[24,26]
      value[1]: Whitespace[28,29] value=" "
      value[2]: Dimension[29,32] name="fr" value=4 integer name[30,32] value[29,30]
      value[3]: Whitespace[32,33] value=" "
      value[4]: Dimension[33,36] name="px" value=0 integer name[34,36] value[33,34]
```

## parses: errors

```
error[40,40]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-rows: 40px 4fr 0px;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-rows:40px 4fr 0}
```

## prints {"mode":"copy"}: code

```
a { grid-template-rows: 40px 4fr 0px; };
```
