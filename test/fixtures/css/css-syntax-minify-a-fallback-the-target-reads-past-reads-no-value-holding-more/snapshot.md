## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] ident[9,13] semicolon[13,14] ident[14,20] colon[20,21] function[21,26|21,25] dimension[26,29|26,27|27,29]integer right-parenthesis[29,30] whitespace[30,31] function[31,38|31,37] number[38,39]integer right-parenthesis[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[1,41]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,13] name="filter" name[2,8] value[9,13]
      value: Ident[9,13] value="none"
    declarations[1]: Declaration[14,40] name="filter" name[14,20] value[21,40]
      value[0]: Function[21,30] name="blur" name[21,25]
        value: Dimension[26,29] name="px" value=1 integer name[27,29] value[26,27]
      value[1]: Whitespace[30,31] value=" "
      value[2]: Function[31,40] name="invert" name[31,37]
        value: Number[38,39] value=1 integer value[38,39]
```

## prints {"mode":"beautify"}: code

```
a {
  filter: none;
  filter: blur(1px) invert(1);
}

```

## prints {"mode":"minify"}: code

```
a{filter:none;filter:blur(1px)invert()}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{filter:none;filter:blur(1px)invert()}
```

## prints {"mode":"copy"}: code

```
a{filter:none;filter:blur(1px) invert(1)}
```
