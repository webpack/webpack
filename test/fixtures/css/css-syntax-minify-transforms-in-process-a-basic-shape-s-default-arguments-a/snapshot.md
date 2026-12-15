## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,19] colon[19,20] function[20,26|20,25] dimension[26,29|26,27|27,29]integer whitespace[29,30] dimension[30,33|30,31|31,33]integer whitespace[33,34] dimension[34,37|34,35|35,37]integer whitespace[37,38] dimension[38,41|38,39|39,41]integer right-parenthesis[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[1,43]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,42] name="-webkit-clip-path" name[2,19] value[20,42]
      value: Function[20,42] name="inset" name[20,25]
        value[0]: Dimension[26,29] name="px" value=1 integer name[27,29] value[26,27]
        value[1]: Whitespace[29,30] value=" "
        value[2]: Dimension[30,33] name="px" value=1 integer name[31,33] value[30,31]
        value[3]: Whitespace[33,34] value=" "
        value[4]: Dimension[34,37] name="px" value=1 integer name[35,37] value[34,35]
        value[5]: Whitespace[37,38] value=" "
        value[6]: Dimension[38,41] name="px" value=1 integer name[39,41] value[38,39]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-clip-path: inset(1px 1px 1px 1px);
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-clip-path:inset(1px)}
```

## prints {"mode":"copy"}: code

```
a{-webkit-clip-path:inset(1px 1px 1px 1px)}
```
