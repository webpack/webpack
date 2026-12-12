## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] whitespace[8,9] ident[9,12] whitespace[12,13] delim[13,14] ident[14,23] semicolon[23,24] ident[24,31] colon[31,32] semicolon[32,33] ident[33,34] colon[34,35] ident[35,36] whitespace[36,37] ident[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,23] name="color" important name[2,7] value[9,12]
      value: Ident[9,12] value="RED"
    declarations[1]: Declaration[24,32] name="--empty" name[24,31]
    declarations[2]: Declaration[33,38] name="b" name[33,34] value[35,38]
      value[0]: Ident[35,36] value="x"
      value[1]: Whitespace[36,37] value=" "
      value[2]: Ident[37,38] value="y"
```

## prints {"mode":"beautify"}: code

```
a {
  color: RED !important;
  --empty: ;
  b: x y;
}
```

## prints {"mode":"minify"}: code

```
a{color:red!important;--empty:;b:x y}
```

## prints {"visit":{"types":["Declaration"],"fields":["rangeOf:value"],"exit":false}}: visits

```
Declaration[2,23] rangeOf:value=[9,12]
Declaration[24,32] rangeOf:value=null
Declaration[33,38] rangeOf:value=[35,38]
```

## prints {"mode":"copy"}: code

```
a{color: RED !important;--empty:;b:x y}
```
