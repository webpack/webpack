## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,16] whitespace[16,17] function[17,21|17,20] number[21,24]integer whitespace[24,25] percentage[25,27|25,26]integer whitespace[27,28] percentage[28,30|28,29]integer right-parenthesis[30,31] whitespace[31,32] ident[32,33] whitespace[33,34] ident[34,35] whitespace[35,36] ident[36,37] right-parenthesis[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,38] name="color" name[2,7] value[8,38]
      value: Function[8,38] name="rgb" name[8,11]
        value[0]: Ident[12,16] value="from"
        value[1]: Whitespace[16,17] value=" "
        value[2]: Function[17,31] name="hwb" name[17,20]
          value[0]: Number[21,24] value=194 integer value[21,24]
          value[1]: Whitespace[24,25] value=" "
          value[2]: Percentage[25,27] value=0 integer value[25,26]
          value[3]: Whitespace[27,28] value=" "
          value[4]: Percentage[28,30] value=0 integer value[28,29]
        value[3]: Whitespace[31,32] value=" "
        value[4]: Ident[32,33] value="r"
        value[5]: Whitespace[33,34] value=" "
        value[6]: Ident[34,35] value="g"
        value[7]: Whitespace[35,36] value=" "
        value[8]: Ident[36,37] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(from hwb(194 0% 0%) r g b);
}

```

## prints {"mode":"minify"}: code

```
a{color:rgb(from hwb(194 0% 0%) r g b)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a{color:#00c3ff;color:rgb(from hwb(194 0% 0%) r g b)}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(from hwb(194 0% 0%) r g b)}
```
