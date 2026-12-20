## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,16] whitespace[16,17] function[17,21|17,20] number[21,23]integer whitespace[23,24] number[24,26]integer whitespace[26,27] number[27,29]integer right-parenthesis[29,30] whitespace[30,31] ident[31,32] whitespace[32,33] ident[33,34] whitespace[34,35] ident[35,36] right-parenthesis[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,37] name="color" name[2,7] value[8,37]
      value: Function[8,37] name="rgb" name[8,11]
        value[0]: Ident[12,16] value="from"
        value[1]: Whitespace[16,17] value=" "
        value[2]: Function[17,30] name="lch" name[17,20]
          value[0]: Number[21,23] value=50 integer value[21,23]
          value[1]: Whitespace[23,24] value=" "
          value[2]: Number[24,26] value=30 integer value[24,26]
          value[3]: Whitespace[26,27] value=" "
          value[4]: Number[27,29] value=40 integer value[27,29]
        value[3]: Whitespace[30,31] value=" "
        value[4]: Ident[31,32] value="r"
        value[5]: Whitespace[32,33] value=" "
        value[6]: Ident[33,34] value="g"
        value[7]: Whitespace[34,35] value=" "
        value[8]: Ident[35,36] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(from lch(50 30 40) r g b);
}

```

## prints {"mode":"minify"}: code

```
a{color:rgb(from lch(50 30 40) r g b)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a{color:#a26757;color:rgb(from lch(50 30 40) r g b)}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(from lch(50 30 40) r g b)}
```
