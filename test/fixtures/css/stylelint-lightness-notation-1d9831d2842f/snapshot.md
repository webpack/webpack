## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] ident[15,19] whitespace[19,20] function[20,24|20,23] number[24,28]number whitespace[28,29] number[29,30]integer whitespace[30,31] number[31,32]integer right-parenthesis[32,33] whitespace[33,34] ident[34,35] whitespace[35,36] ident[36,37] whitespace[37,38] ident[38,39] right-parenthesis[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,41] name="color" name[4,9] value[11,40]
      value: Function[11,40] name="lch" name[11,14]
        value[0]: Ident[15,19] value="from"
        value[1]: Whitespace[19,20] value=" "
        value[2]: Function[20,33] name="lch" name[20,23]
          value[0]: Number[24,28] value=52.9 value[24,28]
          value[1]: Whitespace[28,29] value=" "
          value[2]: Number[29,30] value=0 integer value[29,30]
          value[3]: Whitespace[30,31] value=" "
          value[4]: Number[31,32] value=0 integer value[31,32]
        value[3]: Whitespace[33,34] value=" "
        value[4]: Ident[34,35] value="l"
        value[5]: Whitespace[35,36] value=" "
        value[6]: Ident[36,37] value="c"
        value[7]: Whitespace[37,38] value=" "
        value[8]: Ident[38,39] value="h"
```

## prints {"mode":"beautify"}: code

```
a {
  color: lch(from lch(52.9 0 0) l c h);
}

```

## prints {"mode":"minify"}: code

```
a{color:#7e7e7e}
```

## prints {"mode":"copy"}: code

```
a { color: lch(from lch(52.9 0 0) l c h) }
```
