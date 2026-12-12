## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] whitespace[15,16] number[16,17]integer whitespace[17,18] comma[18,19] whitespace[19,21] number[21,22]integer whitespace[22,23] comma[23,24] whitespace[24,27] number[27,28]integer right-parenthesis[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
length 762, sha256 3b0871d86378924f
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="color" name[4,9] valu
…
2]
        value[6]: Whitespace[22,23] value=" "
        value[7]: Comma[23,24] value=","
        value[8]: Whitespace[24,27] value="\r\n "
        value[9]: Number[27,28] value=0 integer value[27,28]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(0 , 0 , 0);
}
```

## prints {"mode":"minify"}: code

```
a{color:#000}
```

## prints {"mode":"copy"}: code

```
"a { color: rgb(\n0 ,\n 0 ,\r\n 0) }"
```
