## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,19|12,17|17,19]number whitespace[19,20] dimension[20,28|20,26|26,28]number semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="myprop" name[4,10] value[12,28]
      value[0]: Dimension[12,19] name="px" value=6.123 name[17,19] value[12,17]
      value[1]: Whitespace[19,20] value=" "
      value[2]: Dimension[20,28] name="px" value=3.1234 name[26,28] value[20,26]
```

## prints {"mode":"beautify"}: code

```
a {
  myprop: 6.123px 3.1234px;
}

```

## prints {"mode":"minify"}: code

```
a{myprop:6.123px 3.1234px}
```

## prints {"mode":"copy"}: code

```
a { myprop: 6.123px 3.1234px; }
```
