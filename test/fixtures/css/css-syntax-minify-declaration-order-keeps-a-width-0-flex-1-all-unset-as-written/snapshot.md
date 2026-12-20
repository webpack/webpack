## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] number[8,9]integer semicolon[9,10] ident[10,14] colon[14,15] number[15,16]integer semicolon[16,17] ident[17,20] colon[20,21] ident[21,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,9] name="width" name[2,7] value[8,9]
      value: Number[8,9] value=0 integer value[8,9]
    declarations[1]: Declaration[10,16] name="flex" name[10,14] value[15,16]
      value: Number[15,16] value=1 integer value[15,16]
    declarations[2]: Declaration[17,26] name="all" name[17,20] value[21,26]
      value: Ident[21,26] value="unset"
```

## prints {"mode":"beautify"}: code

```
a {
  width: 0;
  flex: 1;
  all: unset;
}

```

## prints {"mode":"minify"}: code

```
a{width:0;flex:1;all:unset}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{width:0;flex:1;all:unset}
```

## prints {"mode":"copy"}: code

```
a{width:0;flex:1;all:unset}
```
