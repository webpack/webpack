## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] number[12,13]integer semicolon[13,14] ident[14,25] colon[25,26] number[26,27]integer semicolon[27,28] ident[28,38] colon[38,39] percentage[39,41|39,40]integer right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[1,42]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,13] name="flex-grow" name[2,11] value[12,13]
      value: Number[12,13] value=1 integer value[12,13]
    declarations[1]: Declaration[14,27] name="flex-shrink" name[14,25] value[26,27]
      value: Number[26,27] value=2 integer value[26,27]
    declarations[2]: Declaration[28,41] name="flex-basis" name[28,38] value[39,41]
      value: Percentage[39,41] value=0 integer value[39,40]
```

## prints {"mode":"beautify"}: code

```
a {
  flex-grow: 1;
  flex-shrink: 2;
  flex-basis: 0%;
}

```

## prints {"mode":"minify"}: code

```
a{flex:1 2}
```

## prints {"mode":"copy"}: code

```
a{flex-grow:1;flex-shrink:2;flex-basis:0%}
```
