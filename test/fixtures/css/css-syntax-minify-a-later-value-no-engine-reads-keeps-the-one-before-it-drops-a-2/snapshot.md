## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,16] colon[16,17] function[17,23|17,22] number[23,24]integer right-parenthesis[24,25] delim[25,26] ident[26,35] semicolon[35,36] ident[36,45] colon[45,46] function[46,52|46,51] number[52,53]integer right-parenthesis[53,54] delim[54,55] ident[55,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: QualifiedRule[0,65] block[1,65]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,35] name="-moz-transform" important name[2,16] value[17,25]
      value: Function[17,25] name="scale" name[17,22]
        value: Number[23,24] value=1 integer value[23,24]
    declarations[1]: Declaration[36,64] name="transform" important name[36,45] value[46,54]
      value: Function[46,54] name="scale" name[46,51]
        value: Number[52,53] value=1 integer value[52,53]
```

## prints {"mode":"beautify"}: code

```
a {
  -moz-transform: scale(1) !important;
  transform: scale(1) !important;
}

```

## prints {"mode":"minify"}: code

```
a{-moz-transform:scale(1)!important;transform:scale(1)!important}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 140","firefox 140","safari 26.2"]}}: code

```
a{transform:scale(1)!important}
```

## prints {"mode":"copy"}: code

```
a{-moz-transform:scale(1)!important;transform:scale(1)!important}
```
