## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] comment[15,27|17,25|15,17]/* whitespace[27,28] dimension[28,32|28,30|30,32]integer semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="font-size" name[4,13] value[28,32]
      value: Dimension[28,32] name="px" value=12 integer name[30,32] value[28,30]
```

## prints {"mode":"beautify"}: code

```
a {
  font-size: /* 1.2rem */ 12px;
}

```

## prints {"mode":"minify"}: code

```
a{font-size:12px}
```

## prints {"mode":"copy"}: code

```
a { font-size: /* 1.2rem */ 12px; }
```
