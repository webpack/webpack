## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] number[13,14]integer whitespace[14,15] comment[15,24|17,22|15,17]/* semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,24] name="padding" name[4,11] value[13,14]
      value: Number[13,14] value=0 integer value[13,14]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: 0 /* 0px */;
}

```

## prints {"mode":"minify"}: code

```
a{padding:0}
```

## prints {"mode":"copy"}: code

```
a { padding: 0 /* 0px */; }
```
