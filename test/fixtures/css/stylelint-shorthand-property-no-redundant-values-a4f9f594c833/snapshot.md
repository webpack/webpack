## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,15|12,13|13,15]integer whitespace[15,16] comment[16,25|18,23|16,18]/* whitespace[25,26] dimension[26,29|26,27|27,29]integer semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="margin" name[4,10] value[12,29]
      value[0]: Dimension[12,15] name="px" value=1 integer name[13,15] value[12,13]
      value[1]: Whitespace[15,16] value=" "
      value[2]: Whitespace[25,26] value=" "
      value[3]: Dimension[26,29] name="px" value=1 integer name[27,29] value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 1px /* foo */ 1px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:1px}
```

## prints {"mode":"copy"}: code

```
a { margin: 1px /* foo */ 1px; }
```
