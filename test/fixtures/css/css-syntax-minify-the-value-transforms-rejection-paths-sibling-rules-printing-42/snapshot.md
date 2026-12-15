## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,17] left-curly-bracket[17,18] ident[18,21] colon[21,22] number[22,23]integer right-curly-bracket[23,24] ident[24,25] colon[25,26] ident[26,41] left-curly-bracket[41,42] ident[42,45] colon[45,46] number[46,47]integer right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules[0]: QualifiedRule[0,24] block[17,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,17] value="totally-made-up"
    declarations: Declaration[18,23] name="top" name[18,21] value[22,23]
      value: Number[22,23] value=0 integer value[22,23]
  rules[1]: QualifiedRule[24,48] block[41,48]
    prelude[0]: Ident[24,25] value="b"
    prelude[1]: Colon[25,26] value=":"
    prelude[2]: Ident[26,41] value="totally-made-up"
    declarations: Declaration[42,47] name="top" name[42,45] value[46,47]
      value: Number[46,47] value=0 integer value[46,47]
```

## prints {"mode":"beautify"}: code

```
a:totally-made-up {
  top: 0;
}
b:totally-made-up {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a:totally-made-up{top:0}b:totally-made-up{top:0}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
a:totally-made-up{top:0}b:totally-made-up{top:0}
```

## prints {"mode":"copy"}: code

```
a:totally-made-up{top:0}b:totally-made-up{top:0}
```
