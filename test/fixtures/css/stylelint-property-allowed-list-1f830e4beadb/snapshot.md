## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] dimension[17,20|17,18|18,20]integer whitespace[20,21] ident[21,24] semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,24] name="text-stroke" name[4,15] value[17,24]
      value[0]: Dimension[17,20] name="px" value=2 integer name[18,20] value[17,18]
      value[1]: Whitespace[20,21] value=" "
      value[2]: Ident[21,24] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  text-stroke: 2px red;
}

```

## prints {"mode":"minify"}: code

```
a{text-stroke:2px red}
```

## prints {"mode":"copy"}: code

```
a { text-stroke: 2px red; }
```
