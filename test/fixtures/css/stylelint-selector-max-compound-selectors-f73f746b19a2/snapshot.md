## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,9] colon[9,10] whitespace[10,11] number[11,12]integer semicolon[12,13] whitespace[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[4,15]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,3] value="b"
    prelude[3]: Whitespace[3,4] value=" "
    declarations: Declaration[6,12] name="top" name[6,9] value[11,12]
      value: Number[11,12] value=0 integer value[11,12]
```

## prints {"mode":"beautify"}: code

```
a b {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a b{top:0}
```

## prints {"mode":"copy"}: code

```
a b { top: 0; }
```
