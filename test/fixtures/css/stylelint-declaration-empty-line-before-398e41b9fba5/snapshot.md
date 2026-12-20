## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,11] colon[11,12] whitespace[12,13] ident[13,17] semicolon[17,18] whitespace[18,21] ident[21,24] colon[24,25] whitespace[25,26] dimension[26,30|26,28|28,30]integer semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[6,17] name="--foo" name[6,11] value[13,17]
      value: Ident[13,17] value="pink"
    declarations[1]: Declaration[21,30] name="top" name[21,24] value[26,30]
      value: Dimension[26,30] name="px" value=15 integer name[28,30] value[26,28]
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: pink;
  top: 15px;
}

```

## prints {"mode":"minify"}: code

```
a{--foo:pink;top:15px}
```

## prints {"mode":"copy"}: code

```
a {
  --foo: pink;
  top: 15px;
}
```
