## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] ident[15,19] whitespace[19,20] function[20,24|20,23] number[24,25]integer whitespace[25,26] number[26,27]integer whitespace[27,28] number[28,30]integer right-parenthesis[30,31] whitespace[31,32] number[32,33]integer whitespace[33,34] ident[34,35] whitespace[35,36] ident[36,37] right-parenthesis[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,39] name="color" name[4,9] value[11,38]
      value: Function[11,38] name="hsl" name[11,14]
        value[0]: Ident[15,19] value="FROM"
        value[1]: Whitespace[19,20] value=" "
        value[2]: Function[20,31] name="lch" name[20,23]
          value[0]: Number[24,25] value=0 integer value[24,25]
          value[1]: Whitespace[25,26] value=" "
          value[2]: Number[26,27] value=0 integer value[26,27]
          value[3]: Whitespace[27,28] value=" "
          value[4]: Number[28,30] value=10 integer value[28,30]
        value[3]: Whitespace[31,32] value=" "
        value[4]: Number[32,33] value=0 integer value[32,33]
        value[5]: Whitespace[33,34] value=" "
        value[6]: Ident[34,35] value="s"
        value[7]: Whitespace[35,36] value=" "
        value[8]: Ident[36,37] value="l"
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsl(from lch(0 0 10) 0 s l);
}

```

## prints {"mode":"minify"}: code

```
a{color:#000}
```

## prints {"mode":"copy"}: code

```
a { color: hsl(FROM lch(0 0 10) 0 s l) }
```
