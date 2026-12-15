## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,24] colon[24,25] whitespace[25,26] ident[26,31] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[15,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,14] value="beforeblock"
    prelude[4]: Whitespace[14,15] value=" "
    declarations: Declaration[17,31] name="display" name[17,24] value[26,31]
      value: Ident[26,31] value="BLOCK"
```

## prints {"mode":"beautify"}: code

```
a::beforeblock {
  display: block;
}

```

## prints {"mode":"minify"}: code

```
a::beforeblock{display:block}
```

## prints {"mode":"copy"}: code

```
a::beforeblock { display: BLOCK; }
```
