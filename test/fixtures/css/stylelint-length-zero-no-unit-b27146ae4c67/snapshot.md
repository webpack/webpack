## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] dimension[23,26|23,24|24,26]integer whitespace[26,27] right-curly-bracket[27,28] semicolon[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="grid-auto-columns" name[4,21] value[23,26]
      value: Dimension[23,26] name="px" value=0 integer name[24,26] value[23,24]
```

## parses: errors

```
error[29,29]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
a {
  grid-auto-columns: 0px;
}

```

## prints {"mode":"minify"}: code

```
a{grid-auto-columns:0}
```

## prints {"mode":"copy"}: code

```
a { grid-auto-columns: 0px };
```
