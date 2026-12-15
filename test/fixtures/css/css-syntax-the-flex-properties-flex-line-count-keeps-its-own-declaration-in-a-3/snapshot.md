## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] number[12,13]integer semicolon[13,14] ident[14,25] colon[25,26] number[26,27]integer semicolon[27,28] ident[28,38] colon[38,39] number[39,40]integer semicolon[40,41] ident[41,56] colon[56,57] number[57,58]integer right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: QualifiedRule[0,59] block[1,59]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,13] name="flex-grow" name[2,11] value[12,13]
      value: Number[12,13] value=1 integer value[12,13]
    declarations[1]: Declaration[14,27] name="flex-shrink" name[14,25] value[26,27]
      value: Number[26,27] value=1 integer value[26,27]
    declarations[2]: Declaration[28,40] name="flex-basis" name[28,38] value[39,40]
      value: Number[39,40] value=0 integer value[39,40]
    declarations[3]: Declaration[41,58] name="flex-line-count" name[41,56] value[57,58]
      value: Number[57,58] value=2 integer value[57,58]
```

## prints {"mode":"beautify"}: code

```
a {
  flex-grow: 1;
  flex-shrink: 1;
  flex-basis: 0;
  flex-line-count: 2;
}

```

## prints {"mode":"minify"}: code

```
a{flex:1 1 0;flex-line-count:2}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
a{flex:1 1 0;flex-line-count:2}
```

## prints {"mode":"copy"}: code

```
a{flex-grow:1;flex-shrink:1;flex-basis:0;flex-line-count:2}
```
