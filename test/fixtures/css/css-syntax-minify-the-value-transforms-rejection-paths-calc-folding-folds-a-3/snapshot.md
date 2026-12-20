## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] function[18,23|18,22] dimension[23,26|23,25|25,26]integer delim[26,27] number[27,28]integer right-parenthesis[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="animation-delay" name[2,17] value[18,29]
      value: Function[18,29] name="calc" name[18,22]
        value[0]: Dimension[23,26] name="s" value=-1 integer name[25,26] value[23,25]
        value[1]: Delim[26,27] value="/"
        value[2]: Number[27,28] value=4 integer value[27,28]
```

## prints {"mode":"beautify"}: code

```
a {
  animation-delay: calc(-1s / 4);
}

```

## prints {"mode":"minify"}: code

```
a{animation-delay:-.25s}
```

## prints {"mode":"copy"}: code

```
a{animation-delay:calc(-1s/4)}
```
