## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] ident[19,23] whitespace[23,24] ident[24,27] whitespace[27,28] dimension[28,32|28,30|30,32]integer right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="transform-origin" name[2,18] value[19,32]
      value[0]: Ident[19,23] value="left"
      value[1]: Whitespace[23,24] value=" "
      value[2]: Ident[24,27] value="top"
      value[3]: Whitespace[27,28] value=" "
      value[4]: Dimension[28,32] name="px" value=10 integer name[30,32] value[28,30]
```

## prints {"mode":"beautify"}: code

```
a {
  transform-origin: left top 10px;
}

```

## prints {"mode":"minify"}: code

```
a{transform-origin:left top 10px}
```

## prints {"mode":"copy"}: code

```
a{transform-origin:left top 10px}
```
