## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] ident[15,19] whitespace[19,20] ident[20,23] whitespace[23,24] number[24,28]number whitespace[28,29] ident[29,30] whitespace[30,31] ident[31,32] right-parenthesis[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,34] name="color" name[4,9] value[11,33]
      value: Function[11,33] name="lch" name[11,14]
        value[0]: Ident[15,19] value="from"
        value[1]: Whitespace[19,20] value=" "
        value[2]: Ident[20,23] value="red"
        value[3]: Whitespace[23,24] value=" "
        value[4]: Number[24,28] value=52.9 value[24,28]
        value[5]: Whitespace[28,29] value=" "
        value[6]: Ident[29,30] value="c"
        value[7]: Whitespace[30,31] value=" "
        value[8]: Ident[31,32] value="h"
```

## prints {"mode":"beautify"}: code

```
a {
  color: lch(from red 52.9 c h);
}

```

## prints {"mode":"minify"}: code

```
a{color:lch(from red 52.9 c h)}
```

## prints {"mode":"copy"}: code

```
a { color: lch(from red 52.9 c h) }
```
