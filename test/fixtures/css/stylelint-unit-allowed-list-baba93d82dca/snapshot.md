## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,16|12,13|13,16]integer whitespace[16,17] ident[17,22] whitespace[22,23] ident[23,29] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="border" name[4,10] value[12,29]
      value[0]: Dimension[12,16] name="rem" value=1 integer name[13,16] value[12,13]
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,22] value="solid"
      value[3]: Whitespace[22,23] value=" "
      value[4]: Ident[23,29] value="purple"
```

## prints {"mode":"beautify"}: code

```
a {
  border: 1rem solid purple;
}

```

## prints {"mode":"minify"}: code

```
a{border:1rem solid purple}
```

## prints {"mode":"copy"}: code

```
a { border: 1rem solid purple; }
```
