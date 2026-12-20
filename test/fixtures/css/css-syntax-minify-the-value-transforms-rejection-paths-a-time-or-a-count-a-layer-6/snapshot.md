## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] dimension[12,14|12,13|13,14]integer whitespace[14,15] ident[15,16] comma[16,17] comma[17,18] dimension[18,20|18,19|19,20]integer whitespace[20,21] ident[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="animation" name[2,11] value[12,22]
      value[0]: Dimension[12,14] name="s" value=1 integer name[13,14] value[12,13]
      value[1]: Whitespace[14,15] value=" "
      value[2]: Ident[15,16] value="x"
      value[3]: Comma[16,17] value=","
      value[4]: Comma[17,18] value=","
      value[5]: Dimension[18,20] name="s" value=2 integer name[19,20] value[18,19]
      value[6]: Whitespace[20,21] value=" "
      value[7]: Ident[21,22] value="y"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: 1s x, , 2s y;
}

```

## prints {"mode":"minify"}: code

```
a{animation:1s x,,2s y}
```

## prints {"mode":"copy"}: code

```
a{animation:1s x,,2s y}
```
