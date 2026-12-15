## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,8] colon[8,9] dimension[9,13|9,11|11,13]integer semicolon[13,14] whitespace[14,20] ident[20,26] colon[26,27] whitespace[27,28] dimension[28,31|28,29|29,31]integer semicolon[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
length 448, sha256 f66c281285e81372
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[5,13] name="top" name[5,8] val
…
value=15 integer name[11,13] value[9,11]
    declarations[1]: Declaration[20,31] name="bottom" name[20,26] value[28,31]
      value: Dimension[28,31] name="px" value=5 integer name[29,31] value[28,29]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 15px;

  bottom: 5px;
}

```

## prints {"mode":"minify"}: code

```
a{top:15px;bottom:5px}
```

## prints {"mode":"copy"}: code

```
"a {\n top:15px; \r\n\r\n bottom: 5px;}"
```
