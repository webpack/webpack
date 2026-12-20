## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,20] whitespace[20,21] function[21,26|21,25] dimension[26,31|26,28|28,31]integer whitespace[31,32] delim[32,33] whitespace[33,34] dimension[34,38|34,35|35,38]integer right-parenthesis[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,39] name="font-style" name[2,12] value[13,39]
      value[0]: Ident[13,20] value="oblique"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Function[21,39] name="calc" name[21,25]
        value[0]: Dimension[26,31] name="deg" value=10 integer name[28,31] value[26,28]
        value[1]: Whitespace[31,32] value=" "
        value[2]: Delim[32,33] value="+"
        value[3]: Whitespace[33,34] value=" "
        value[4]: Dimension[34,38] name="deg" value=5 integer name[35,38] value[34,35]
```

## prints {"mode":"beautify"}: code

```
a {
  font-style: oblique calc(10deg + 5deg);
}

```

## prints {"mode":"minify"}: code

```
a{font-style:oblique 15deg}
```

## prints {"mode":"copy"}: code

```
a{font-style:oblique calc(10deg + 5deg)}
```
