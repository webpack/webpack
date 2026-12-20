## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,13] whitespace[13,14] dimension[14,16|14,15|15,16]integer semicolon[16,17] ident[17,36] colon[36,37] ident[37,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[1,42]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="animation" name[2,11] value[12,16]
      value[0]: Ident[12,13] value="x"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,16] name="s" value=1 integer name[15,16] value[14,15]
    declarations[1]: Declaration[17,41] name="animation-fill-mode" name[17,36] value[37,41]
      value: Ident[37,41] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: x 1s;
  animation-fill-mode: none;
}

```

## prints {"mode":"minify"}: code

```
a{animation:x 1s;animation-fill-mode:none}
```

## prints {"mode":"copy"}: code

```
a{animation:x 1s;animation-fill-mode:none}
```
