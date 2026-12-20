## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,18|12,17] number[18,19]integer right-parenthesis[19,20] delim[20,21] ident[21,30] semicolon[30,31] ident[31,45] colon[45,46] function[46,52|46,51] number[52,53]integer right-parenthesis[53,54] delim[54,55] ident[55,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: QualifiedRule[0,65] block[1,65]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,30] name="transform" important name[2,11] value[12,20]
      value: Function[12,20] name="scale" name[12,17]
        value: Number[18,19] value=1 integer value[18,19]
    declarations[1]: Declaration[31,64] name="-moz-transform" important name[31,45] value[46,54]
      value: Function[46,54] name="scale" name[46,51]
        value: Number[52,53] value=1 integer value[52,53]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: scale(1) !important;
  -moz-transform: scale(1) !important;
}

```

## prints {"mode":"minify"}: code

```
a{transform:scale(1)!important;-moz-transform:scale(1)!important}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 140","firefox 140","safari 26.2"]}}: code

```
a{transform:scale(1)!important}
```

## prints {"mode":"copy"}: code

```
a{transform:scale(1)!important;-moz-transform:scale(1)!important}
```
