## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] number[9,10]integer semicolon[10,11] ident[11,16] colon[16,17] number[17,18]integer semicolon[18,19] ident[19,35] colon[35,36] dimension[36,38|36,37|37,38]integer semicolon[38,39] ident[39,58] colon[58,59] ident[59,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,67] block[1,67]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,10] name="height" name[2,8] value[9,10]
      value: Number[9,10] value=0 integer value[9,10]
    declarations[1]: Declaration[11,18] name="width" name[11,16] value[17,18]
      value: Number[17,18] value=0 integer value[17,18]
    declarations[2]: Declaration[19,38] name="transition-delay" name[19,35] value[36,38]
      value: Dimension[36,38] name="s" value=1 integer name[37,38] value[36,37]
    declarations[3]: Declaration[39,66] name="transition-property" name[39,58] value[59,66]
      value: Ident[59,66] value="opacity"
```

## prints {"mode":"beautify"}: code

```
a {
  height: 0;
  width: 0;
  transition-delay: 1s;
  transition-property: opacity;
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
a{height:0;width:0;transition-delay:1s;transition-property:opacity}
```
