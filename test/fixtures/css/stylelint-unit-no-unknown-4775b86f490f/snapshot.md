## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] dimension[15,21|15,18|18,21]integer comma[21,22] whitespace[22,23] number[23,24]integer comma[24,25] whitespace[25,26] number[26,28]integer right-parenthesis[28,29] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="color" name[4,9] value[11,29]
      value: Function[11,29] name="hsl" name[11,14]
        value[0]: Dimension[15,21] name="pix" value=255 integer name[18,21] value[15,18]
        value[1]: Comma[21,22] value=","
        value[2]: Whitespace[22,23] value=" "
        value[3]: Number[23,24] value=0 integer value[23,24]
        value[4]: Comma[24,25] value=","
        value[5]: Whitespace[25,26] value=" "
        value[6]: Number[26,28] value=51 integer value[26,28]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsl(255pix, 0, 51);
}

```

## prints {"mode":"minify"}: code

```
a{color:hsl(255pix,0,51)}
```

## prints {"mode":"copy"}: code

```
a { color: hsl(255pix, 0, 51); }
```
