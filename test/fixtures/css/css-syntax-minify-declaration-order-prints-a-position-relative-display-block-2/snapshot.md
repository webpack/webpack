## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] ident[9,16] semicolon[16,17] ident[17,28] colon[28,29] number[29,30]integer semicolon[30,31] ident[31,38] colon[38,39] ident[39,44] semicolon[44,45] ident[45,53] colon[53,54] ident[54,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: QualifiedRule[0,63] block[1,63]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="cursor" name[2,8] value[9,16]
      value: Ident[9,16] value="pointer"
    declarations[1]: Declaration[17,30] name="line-height" name[17,28] value[29,30]
      value: Number[29,30] value=0 integer value[29,30]
    declarations[2]: Declaration[31,44] name="display" name[31,38] value[39,44]
      value: Ident[39,44] value="block"
    declarations[3]: Declaration[45,62] name="position" name[45,53] value[54,62]
      value: Ident[54,62] value="relative"
```

## prints {"mode":"beautify"}: code

```
a {
  cursor: pointer;
  line-height: 0;
  display: block;
  position: relative;
}

```

## prints {"mode":"minify"}: code

```
a{cursor:pointer;line-height:0;display:block;position:relative}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{cursor:pointer;line-height:0;display:block;position:relative}
```

## prints {"mode":"copy"}: code

```
a{cursor:pointer;line-height:0;display:block;position:relative}
```
