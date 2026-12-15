## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,15|12,13|13,15]integer whitespace[15,16] ident[16,21] whitespace[21,22] ident[22,26] semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="border" name[4,10] value[12,26]
      value[0]: Dimension[12,15] name="px" value=1 integer name[13,15] value[12,13]
      value[1]: Whitespace[15,16] value=" "
      value[2]: Ident[16,21] value="solid"
      value[3]: Whitespace[21,22] value=" "
      value[4]: Ident[22,26] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  border: 1px solid blue;
}

```

## prints {"mode":"minify"}: code

```
a{border:1px solid blue}
```

## prints {"mode":"copy"}: code

```
a { border: 1px solid blue; }
```
