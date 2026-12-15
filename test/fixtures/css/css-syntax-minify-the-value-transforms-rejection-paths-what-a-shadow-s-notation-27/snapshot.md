## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] dimension[14,17|14,15|15,17]integer whitespace[17,18] dimension[18,21|18,19|19,21]integer whitespace[21,22] ident[22,25] whitespace[25,26] ident[26,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,31] name="text-shadow" name[2,13] value[14,31]
      value[0]: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
      value[1]: Whitespace[17,18] value=" "
      value[2]: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
      value[3]: Whitespace[21,22] value=" "
      value[4]: Ident[22,25] value="red"
      value[5]: Whitespace[25,26] value=" "
      value[6]: Ident[26,31] value="inset"
```

## prints {"mode":"beautify"}: code

```
a {
  text-shadow: 1px 1px red inset;
}

```

## prints {"mode":"minify"}: code

```
a{text-shadow:1px 1px red inset}
```

## prints {"mode":"copy"}: code

```
a{text-shadow:1px 1px red inset}
```
