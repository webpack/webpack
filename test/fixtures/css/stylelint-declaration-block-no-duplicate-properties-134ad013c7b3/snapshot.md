## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] dimension[11,16|11,14|14,16]integer whitespace[16,17] semicolon[17,18] whitespace[18,19] ident[19,24] colon[24,25] whitespace[25,26] dimension[26,31|26,29|29,31]integer semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,17] name="width" name[4,9] value[11,16]
      value: Dimension[11,16] name="vw" value=100 integer name[14,16] value[11,14]
    declarations[1]: Declaration[19,31] name="width" name[19,24] value[26,31]
      value: Dimension[26,31] name="vw" value=100 integer name[29,31] value[26,29]
```

## prints {"mode":"beautify"}: code

```
p {
  width: 100vw;
  width: 100vw;
}

```

## prints {"mode":"minify"}: code

```
p{width:100vw}
```

## prints {"mode":"copy"}: code

```
p { width: 100vw ; width: 100vw; }
```
