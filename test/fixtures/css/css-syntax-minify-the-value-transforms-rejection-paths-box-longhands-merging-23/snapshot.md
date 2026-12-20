## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] dimension[10,13|10,11|11,13]integer whitespace[13,14] ident[14,19] delim[19,20] ident[20,29] semicolon[29,30] ident[30,43] colon[43,44] ident[44,47] delim[47,48] ident[48,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: QualifiedRule[0,58] block[1,58]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,29] name="outline" important name[2,9] value[10,19]
      value[0]: Dimension[10,13] name="px" value=1 integer name[11,13] value[10,11]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Ident[14,19] value="solid"
    declarations[1]: Declaration[30,57] name="outline-color" important name[30,43] value[44,47]
      value: Ident[44,47] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  outline: 1px solid !important;
  outline-color: red !important;
}

```

## prints {"mode":"minify"}: code

```
a{outline:1px solid red!important}
```

## prints {"mode":"copy"}: code

```
a{outline:1px solid!important;outline-color:red!important}
```
