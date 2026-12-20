## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] number[10,11]integer semicolon[11,12] whitespace[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[2,14]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,11] name="left" name[4,8] value[10,11]
      value: Number[10,11] value=0 integer value[10,11]
```

## prints {"mode":"beautify"}: code

```
a {
  left: 0;
}

```

## prints {"mode":"minify"}: code

```
a{left:0}
```

## prints {"mode":"copy"}: code

```
a { left: 0; }
```
