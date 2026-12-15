## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] dimension[10,13|10,11|11,13]integer whitespace[13,14] dimension[14,17|14,15|15,17]integer whitespace[17,18] dimension[18,22|18,19|19,22]integer whitespace[22,23] dimension[23,26|23,24|24,26]integer right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="padding" name[2,9] value[10,26]
      value[0]: Dimension[10,13] name="em" value=0 integer name[11,13] value[10,11]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
      value[3]: Whitespace[17,18] value=" "
      value[4]: Dimension[18,22] name="rem" value=0 integer name[19,22] value[18,19]
      value[5]: Whitespace[22,23] value=" "
      value[6]: Dimension[23,26] name="px" value=1 integer name[24,26] value[23,24]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: 0em 1px 0rem 1px;
}

```

## prints {"mode":"minify"}: code

```
a{padding:0 1px}
```

## prints {"mode":"copy"}: code

```
a{padding:0em 1px 0rem 1px}
```
