## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,13] whitespace[13,14] dimension[14,16|14,15|15,16]integer whitespace[16,17] number[17,18]integer semicolon[18,19] ident[19,44] colon[44,45] number[45,46]integer right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[1,47]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,18] name="animation" name[2,11] value[12,18]
      value[0]: Ident[12,13] value="x"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,16] name="s" value=1 integer name[15,16] value[14,15]
      value[3]: Whitespace[16,17] value=" "
      value[4]: Number[17,18] value=3 integer value[17,18]
    declarations[1]: Declaration[19,46] name="animation-iteration-count" name[19,44] value[45,46]
      value: Number[45,46] value=1 integer value[45,46]
```

## prints {"mode":"beautify"}: code

```
a {
  animation: x 1s 3;
  animation-iteration-count: 1;
}

```

## prints {"mode":"minify"}: code

```
a{animation:x 1s}
```

## prints {"mode":"copy"}: code

```
a{animation:x 1s 3;animation-iteration-count:1}
```
