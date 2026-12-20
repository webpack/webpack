## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] whitespace[10,11] colon[11,12] whitespace[12,13] number[13,14]integer semicolon[14,15] whitespace[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[2,17]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,14] name="margin" name[4,10] value[13,14]
      value: Number[13,14] value=0 integer value[13,14]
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
a { margin : 0; }
```
