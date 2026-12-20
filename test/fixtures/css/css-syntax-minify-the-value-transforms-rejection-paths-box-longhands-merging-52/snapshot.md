## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,13] whitespace[13,14] dimension[14,16|14,15|15,16]integer semicolon[16,17] ident[17,42] colon[42,43] ident[43,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[1,47]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="animation" name[2,11] value[12,16]
      value[0]: Ident[12,13] value="x"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,16] name="s" value=1 integer name[15,16] value[14,15]
    declarations[1]: Declaration[17,46] name="animation-iteration-count" name[17,42] value[43,46]
      value: Ident[43,46] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: x 1s;
  animation-iteration-count: red;
}

```

## prints {"mode":"minify"}: code

```
a{animation:x 1s;animation-iteration-count:red}
```

## prints {"mode":"copy"}: code

```
a{animation:x 1s;animation-iteration-count:red}
```
