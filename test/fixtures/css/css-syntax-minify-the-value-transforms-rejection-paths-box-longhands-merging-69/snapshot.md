## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,13] whitespace[13,14] dimension[14,16|14,15|15,16]integer whitespace[16,17] number[17,18]integer whitespace[18,19] number[19,20]integer semicolon[20,21] ident[21,46] colon[46,47] number[47,48]integer right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[1,49]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,20] name="animation" name[2,11] value[12,20]
      value[0]: Ident[12,13] value="x"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,16] name="s" value=1 integer name[15,16] value[14,15]
      value[3]: Whitespace[16,17] value=" "
      value[4]: Number[17,18] value=2 integer value[17,18]
      value[5]: Whitespace[18,19] value=" "
      value[6]: Number[19,20] value=3 integer value[19,20]
    declarations[1]: Declaration[21,48] name="animation-iteration-count" name[21,46] value[47,48]
      value: Number[47,48] value=4 integer value[47,48]
```

## prints {"mode":"beautify"}: code

```
a {
  animation: x 1s 2 3;
  animation-iteration-count: 4;
}

```

## prints {"mode":"minify"}: code

```
a{animation:x 1s 2 3;animation-iteration-count:4}
```

## prints {"mode":"copy"}: code

```
a{animation:x 1s 2 3;animation-iteration-count:4}
```
