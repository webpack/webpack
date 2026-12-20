## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,18] colon[18,19] whitespace[19,20] dimension[20,23|20,21|21,23]integer whitespace[23,24] comment[24,33|26,31|24,26]/* whitespace[33,34] dimension[34,37|34,35|35,37]integer semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,37] name="padding-inline" name[4,18] value[20,37]
      value[0]: Dimension[20,23] name="vw" value=0 integer name[21,23] value[20,21]
      value[1]: Whitespace[23,24] value=" "
      value[2]: Whitespace[33,34] value=" "
      value[3]: Dimension[34,37] name="vh" value=0 integer name[35,37] value[34,35]
```

## prints {"mode":"beautify"}: code

```
a {
  padding-inline: 0vw /* foo */ 0vh;
}

```

## prints {"mode":"minify"}: code

```
a{padding-inline:0}
```

## prints {"mode":"copy"}: code

```
a { padding-inline: 0vw /* foo */ 0vh; }
```
