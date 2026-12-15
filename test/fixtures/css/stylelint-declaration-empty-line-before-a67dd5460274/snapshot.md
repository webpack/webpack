## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,9] colon[9,10] whitespace[10,11] dimension[11,15|11,13|13,15]integer semicolon[15,16] whitespace[16,19] ident[19,25] colon[25,26] whitespace[26,27] dimension[27,30|27,28|28,30]integer semicolon[30,31] whitespace[31,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
length 451, sha256 10690959d0e372a9
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[6,15] name="top" name[6,9] val
…
alue=15 integer name[13,15] value[11,13]
    declarations[1]: Declaration[19,30] name="bottom" name[19,25] value[27,30]
      value: Dimension[27,30] name="px" value=5 integer name[28,30] value[27,28]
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
"a {\r\n top: 15px;\r\n bottom: 5px;\r\n}"
```
