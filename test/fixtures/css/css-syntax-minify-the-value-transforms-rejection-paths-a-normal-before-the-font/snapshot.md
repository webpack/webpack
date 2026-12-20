## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] ident[7,13] whitespace[13,14] dimension[14,18|14,16|16,18]integer delim[18,19] ident[19,25] whitespace[25,26] ident[26,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,31] name="font" name[2,6] value[7,31]
      value[0]: Ident[7,13] value="normal"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,18] name="px" value=12 integer name[16,18] value[14,16]
      value[3]: Delim[18,19] value="/"
      value[4]: Ident[19,25] value="normal"
      value[5]: Whitespace[25,26] value=" "
      value[6]: Ident[26,31] value="Arial"
```

## prints {"mode":"beautify"}: code

```
a {
  font: normal 12px/normal Arial;
}

```

## prints {"mode":"minify"}: code

```
a{font:12px/normal Arial}
```

## prints {"mode":"copy"}: code

```
a{font:normal 12px/normal Arial}
```
