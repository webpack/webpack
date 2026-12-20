## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] percentage[12,15|12,14]integer whitespace[15,16] number[16,18]integer whitespace[18,19] number[19,21]integer whitespace[21,22] delim[22,23] whitespace[23,24] number[24,26]number right-parenthesis[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="color" name[2,7] value[8,27]
      value: Function[8,27] name="lch" name[8,11]
        value[0]: Percentage[12,15] value=70 integer value[12,14]
        value[1]: Whitespace[15,16] value=" "
        value[2]: Number[16,18] value=40 integer value[16,18]
        value[3]: Whitespace[18,19] value=" "
        value[4]: Number[19,21] value=20 integer value[19,21]
        value[5]: Whitespace[21,22] value=" "
        value[6]: Delim[22,23] value="/"
        value[7]: Whitespace[23,24] value=" "
        value[8]: Number[24,26] value=0.5 value[24,26]
```

## prints {"mode":"beautify"}: code

```
a {
  color: lch(70% 40 20 / 0.5);
}

```

## prints {"mode":"minify"}: code

```
a{color:lch(70% 40 20 / .5)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{color:#ef8f9480;color:lch(70% 40 20 / .5)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]}}: code

```
a{color:rgba(239,143,148,.5);color:lch(70% 40 20 / .5)}
```

## prints {"mode":"copy"}: code

```
a{color:lch(70% 40 20 / .5)}
```
