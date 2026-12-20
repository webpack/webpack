## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] dimension[19,21|19,20|20,21]integer semicolon[21,22] ident[22,41] colon[41,42] ident[42,49] semicolon[49,50] ident[50,56] colon[56,57] number[57,58]integer semicolon[58,59] ident[59,64] colon[64,65] number[65,66]integer right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,67] block[1,67]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,21] name="transition-delay" name[2,18] value[19,21]
      value: Dimension[19,21] name="s" value=1 integer name[20,21] value[19,20]
    declarations[1]: Declaration[22,49] name="transition-property" name[22,41] value[42,49]
      value: Ident[42,49] value="opacity"
    declarations[2]: Declaration[50,58] name="height" name[50,56] value[57,58]
      value: Number[57,58] value=0 integer value[57,58]
    declarations[3]: Declaration[59,66] name="width" name[59,64] value[65,66]
      value: Number[65,66] value=0 integer value[65,66]
```

## prints {"mode":"beautify"}: code

```
a {
  transition-delay: 1s;
  transition-property: opacity;
  height: 0;
  width: 0;
}

```

## prints {"mode":"minify"}: code

```
a{height:0;width:0;transition-delay:1s;transition-property:opacity}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{height:0;width:0;transition-delay:1s;transition-property:opacity}
```

## prints {"mode":"copy"}: code

```
a{transition-delay:1s;transition-property:opacity;height:0;width:0}
```
