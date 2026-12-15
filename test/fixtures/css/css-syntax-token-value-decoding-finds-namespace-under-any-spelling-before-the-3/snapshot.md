## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,15] semicolon[15,16] at-keyword[16,22|17,22] whitespace[22,23] ident[23,24] left-curly-bracket[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules[0]: AtRule[0,15] name="namespace" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,15] value="x"
  rules[1]: AtRule[16,26] name="media" name[17,22] block[24,26]
    prelude[0]: Whitespace[22,23] value=" "
    prelude[1]: Ident[23,24] value="x"
```

## prints {"mode":"beautify"}: code

```
@\6e amespace x;
@media x {
}

```

## prints {"mode":"minify"}: code

```
@namespace x;@media x{}
```

## prints {"mode":"copy"}: code

```
@\6e amespace x;@media x{}
```
