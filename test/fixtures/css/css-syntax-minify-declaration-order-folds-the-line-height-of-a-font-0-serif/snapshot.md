## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] number[7,8]integer whitespace[8,9] ident[9,14] delim[14,15] ident[15,24] semicolon[24,25] ident[25,36] colon[36,37] number[37,38]integer delim[38,39] ident[39,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[1,49]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,24] name="font" important name[2,6] value[7,14]
      value[0]: Number[7,8] value=0 integer value[7,8]
      value[1]: Whitespace[8,9] value=" "
      value[2]: Ident[9,14] value="serif"
    declarations[1]: Declaration[25,48] name="line-height" important name[25,36] value[37,38]
      value: Number[37,38] value=2 integer value[37,38]
```

## prints {"mode":"beautify"}: code

```
a {
  font: 0 serif !important;
  line-height: 2 !important;
}

```

## prints {"mode":"minify"}: code

```
a{font:0/2 serif!important}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{font:0/2 serif!important}
```

## prints {"mode":"copy"}: code

```
a{font:0 serif!important;line-height:2!important}
```
