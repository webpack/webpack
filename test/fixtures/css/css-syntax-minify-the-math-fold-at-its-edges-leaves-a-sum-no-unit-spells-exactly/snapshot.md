## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] dimension[13,19|13,17|17,19]number whitespace[19,20] delim[20,21] whitespace[21,22] dimension[22,28|22,26|26,28]number right-parenthesis[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="width" name[2,7] value[8,29]
      value: Function[8,29] name="calc" name[8,12]
        value[0]: Dimension[13,19] name="px" value=1e-7 name[17,19] value[13,17]
        value[1]: Whitespace[19,20] value=" "
        value[2]: Delim[20,21] value="+"
        value[3]: Whitespace[21,22] value=" "
        value[4]: Dimension[22,28] name="px" value=1e-7 name[26,28] value[22,26]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(1e-7px + 1e-7px);
}

```

## prints {"mode":"minify"}: code

```
a{width:calc(1e-7px + 1e-7px)}
```

## prints {"mode":"copy"}: code

```
a{width:calc(1e-7px + 1e-7px)}
```
