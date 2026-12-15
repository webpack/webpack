## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] percentage[18,21|18,20]integer whitespace[21,22] ident[22,26] comma[26,27] dimension[27,30|27,28|28,30]integer whitespace[30,31] ident[31,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,35] name="background-size" name[2,17] value[18,35]
      value[0]: Percentage[18,21] value=50 integer value[18,20]
      value[1]: Whitespace[21,22] value=" "
      value[2]: Ident[22,26] value="auto"
      value[3]: Comma[26,27] value=","
      value[4]: Dimension[27,30] name="px" value=2 integer name[28,30] value[27,28]
      value[5]: Whitespace[30,31] value=" "
      value[6]: Ident[31,35] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  background-size:
    50% auto,
    2px auto;
}

```

## prints {"mode":"minify"}: code

```
a{background-size:50%,2px}
```

## prints {"mode":"copy"}: code

```
a{background-size:50% auto,2px auto}
```
