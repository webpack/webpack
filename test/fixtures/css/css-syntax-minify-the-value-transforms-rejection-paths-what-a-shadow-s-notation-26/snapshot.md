## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] dimension[14,17|14,15|15,17]integer whitespace[17,18] dimension[18,21|18,19|19,21]integer whitespace[21,22] number[22,23]integer whitespace[23,24] number[24,25]integer whitespace[25,26] ident[26,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="text-shadow" name[2,13] value[14,29]
      value[0]: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
      value[1]: Whitespace[17,18] value=" "
      value[2]: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
      value[3]: Whitespace[21,22] value=" "
      value[4]: Number[22,23] value=0 integer value[22,23]
      value[5]: Whitespace[23,24] value=" "
      value[6]: Number[24,25] value=0 integer value[24,25]
      value[7]: Whitespace[25,26] value=" "
      value[8]: Ident[26,29] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  text-shadow: 1px 1px 0 0 red;
}

```

## prints {"mode":"minify"}: code

```
a{text-shadow:1px 1px 0 0 red}
```

## prints {"mode":"copy"}: code

```
a{text-shadow:1px 1px 0 0 red}
```
