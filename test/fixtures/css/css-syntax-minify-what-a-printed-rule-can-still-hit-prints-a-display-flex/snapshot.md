## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] ident[10,14] delim[14,15] ident[15,24] semicolon[24,25] ident[25,32] colon[32,33] ident[33,44] delim[44,45] ident[45,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[1,55]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,24] name="display" important name[2,9] value[10,14]
      value: Ident[10,14] value="flex"
    declarations[1]: Declaration[25,54] name="display" important name[25,32] value[33,44]
      value: Ident[33,44] value="-webkit-box"
```

## prints {"mode":"beautify"}: code

```
a {
  display: flex !important;
  display: -webkit-box !important;
}

```

## prints {"mode":"minify"}: code

```
a{display:flex!important;display:-webkit-box!important}
```

## prints {"environment":{"browsers":["chrome 130"]},"mode":"minify"}: code

```
a{display:flex!important;display:-webkit-box!important}
```

## prints {"mode":"copy"}: code

```
a{display:flex!important;display:-webkit-box!important}
```
