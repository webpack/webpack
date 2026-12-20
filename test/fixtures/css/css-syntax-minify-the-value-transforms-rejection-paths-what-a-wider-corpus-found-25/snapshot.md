## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,7] colon[7,8] number[8,9]integer whitespace[9,10] number[10,11]integer whitespace[11,12] percentage[12,24|12,23]number semicolon[24,25] ident[25,32] colon[32,33] percentage[33,45|33,44]number right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[2,46]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,24] name="flex" name[3,7] value[8,24]
      value[0]: Number[8,9] value=0 integer value[8,9]
      value[1]: Whitespace[9,10] value=" "
      value[2]: Number[10,11] value=0 integer value[10,11]
      value[3]: Whitespace[11,12] value=" "
      value[4]: Percentage[12,24] value=16.66666667 value[12,23]
    declarations[1]: Declaration[25,45] name="opacity" name[25,32] value[33,45]
      value: Percentage[33,45] value=16.66666667 value[33,44]
```

## prints {"mode":"beautify"}: code

```
.a {
  flex: 0 0 16.66666667%;
  opacity: 16.66666667%;
}

```

## prints {"mode":"minify"}: code

```
.a{opacity:.166666667;flex:0 0 16.6666667%}
```

## prints {"mode":"copy"}: code

```
.a{flex:0 0 16.66666667%;opacity:16.66666667%}
```
