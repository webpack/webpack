## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] number[7,8]integer whitespace[8,9] ident[9,13] semicolon[13,14] ident[14,25] colon[25,26] number[26,27]integer right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,13] name="flex" name[2,6] value[7,13]
      value[0]: Number[7,8] value=1 integer value[7,8]
      value[1]: Whitespace[8,9] value=" "
      value[2]: Ident[9,13] value="auto"
    declarations[1]: Declaration[14,27] name="flex-shrink" name[14,25] value[26,27]
      value: Number[26,27] value=0 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  flex: 1 auto;
  flex-shrink: 0;
}

```

## prints {"mode":"minify"}: code

```
a{flex:1 0 auto}
```

## prints {"mode":"copy"}: code

```
a{flex:1 auto;flex-shrink:0}
```
