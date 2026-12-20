## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] ident[15,22] colon[22,23] whitespace[23,24] ident[24,29] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[13,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,12] value="hoverblock"
    prelude[3]: Whitespace[12,13] value=" "
    declarations: Declaration[15,29] name="display" name[15,22] value[24,29]
      value: Ident[24,29] value="BLOCK"
```

## prints {"mode":"beautify"}: code

```
a:hoverblock {
  display: block;
}

```

## prints {"mode":"minify"}: code

```
a:hoverblock{display:block}
```

## prints {"mode":"copy"}: code

```
a:hoverblock { display: BLOCK; }
```
