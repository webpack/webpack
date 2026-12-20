## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] whitespace[10,11] colon[11,12] number[12,13]integer semicolon[13,14] whitespace[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[2,16]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,13] name="margin" name[4,10] value[12,13]
      value: Number[12,13] value=0 integer value[12,13]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 0;
}

```

## prints {"mode":"minify"}: code

```
a{margin:0}
```

## prints {"mode":"copy"}: code

```
a { margin :0; }
```
