## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,23] whitespace[23,24] dimension[24,26|24,25|25,26]integer comma[26,27] ident[27,32] whitespace[32,33] dimension[33,35|33,34|34,35]integer right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,35] name="transition" name[2,12] value[13,35]
      value[0]: Ident[13,23] value="visibility"
      value[1]: Whitespace[23,24] value=" "
      value[2]: Dimension[24,26] name="s" value=0 integer name[25,26] value[24,25]
      value[3]: Comma[26,27] value=","
      value[4]: Ident[27,32] value="color"
      value[5]: Whitespace[32,33] value=" "
      value[6]: Dimension[33,35] name="s" value=0 integer name[34,35] value[33,34]
```

## prints {"mode":"beautify"}: code

```
a {
  transition:
    visibility 0s,
    color 0s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:visibility,color}
```

## prints {"mode":"copy"}: code

```
a{transition:visibility 0s,color 0s}
```
