## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,20] whitespace[20,21] function[21,26|21,25] dimension[26,31|26,28|28,31]integer whitespace[31,32] delim[32,33] whitespace[33,34] dimension[34,39|34,36|36,39]integer right-parenthesis[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[1,41]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,40] name="font-style" name[2,12] value[13,40]
      value[0]: Ident[13,20] value="oblique"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Function[21,40] name="calc" name[21,25]
        value[0]: Dimension[26,31] name="deg" value=50 integer name[28,31] value[26,28]
        value[1]: Whitespace[31,32] value=" "
        value[2]: Delim[32,33] value="+"
        value[3]: Whitespace[33,34] value=" "
        value[4]: Dimension[34,39] name="deg" value=50 integer name[36,39] value[34,36]
```

## prints {"mode":"beautify"}: code

```
a {
  font-style: oblique calc(50deg + 50deg);
}

```

## prints {"mode":"minify"}: code

```
a{font-style:oblique calc(100deg)}
```

## prints {"mode":"copy"}: code

```
a{font-style:oblique calc(50deg + 50deg)}
```
