## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] number[12,15]integer whitespace[15,16] percentage[16,18|16,17]integer whitespace[18,19] percentage[19,21|19,20]integer whitespace[21,22] delim[22,23] whitespace[23,24] number[24,28]number right-parenthesis[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="color" name[2,7] value[8,29]
      value: Function[8,29] name="hwb" name[8,11]
        value[0]: Number[12,15] value=194 integer value[12,15]
        value[1]: Whitespace[15,16] value=" "
        value[2]: Percentage[16,18] value=0 integer value[16,17]
        value[3]: Whitespace[18,19] value=" "
        value[4]: Percentage[19,21] value=0 integer value[19,20]
        value[5]: Whitespace[21,22] value=" "
        value[6]: Delim[22,23] value="/"
        value[7]: Whitespace[23,24] value=" "
        value[8]: Number[24,28] value=0.999 value[24,28]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hwb(194 0% 0% / 0.999);
}

```

## prints {"mode":"minify"}: code

```
a{color:hwb(194 0% 0% / .999)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]}}: code

```
a{color:#00c3ff;color:hwb(194 0% 0% / .999)}
```

## prints {"mode":"copy"}: code

```
a{color:hwb(194 0% 0% / .999)}
```
