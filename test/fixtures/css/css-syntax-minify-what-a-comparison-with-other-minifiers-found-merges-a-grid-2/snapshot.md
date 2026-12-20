## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] string[16,21|17,20] string[21,26|22,25] dimension[26,29|26,27|27,29]integer delim[29,30] dimension[30,33|30,31|31,33]integer whitespace[33,34] dimension[34,37|34,35|35,37]integer right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,37] name="grid-template" name[2,15] value[16,37]
      value[0]: String[16,21] value="a b" value[17,20]
      value[1]: String[21,26] value="c d" value[22,25]
      value[2]: Dimension[26,29] name="fr" value=1 integer name[27,29] value[26,27]
      value[3]: Delim[29,30] value="/"
      value[4]: Dimension[30,33] name="fr" value=1 integer name[31,33] value[30,31]
      value[5]: Whitespace[33,34] value=" "
      value[6]: Dimension[34,37] name="fr" value=2 integer name[35,37] value[34,35]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template: "a b" "c d" 1fr/1fr 2fr;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template:"a b""c d"1fr/1fr 2fr}
```

## prints {"mode":"copy"}: code

```
a{grid-template:"a b""c d"1fr/1fr 2fr}
```
