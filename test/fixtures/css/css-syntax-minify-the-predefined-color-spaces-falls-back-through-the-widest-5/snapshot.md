## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] function[29,33|29,32] number[33,36]integer whitespace[36,37] percentage[37,40|37,39]integer whitespace[40,41] percentage[41,44|41,43]integer right-parenthesis[44,45] comma[45,46] function[46,52|46,51] number[52,58]number whitespace[58,59] number[59,65]number whitespace[65,66] number[66,71]number right-parenthesis[71,72] right-parenthesis[72,73] right-curly-bracket[73,74] end=74
```

## parses: tree

```
Stylesheet[0,74]
  rules: QualifiedRule[0,74] block[1,74]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,73] name="background" name[2,12] value[13,73]
      value: Function[13,73] name="linear-gradient" name[13,28]
        value[0]: Function[29,45] name="hwb" name[29,32]
          value[0]: Number[33,36] value=120 integer value[33,36]
          value[1]: Whitespace[36,37] value=" "
          value[2]: Percentage[37,40] value=20 integer value[37,39]
          value[3]: Whitespace[40,41] value=" "
          value[4]: Percentage[41,44] value=30 integer value[41,43]
        value[1]: Comma[45,46] value=","
        value[2]: Function[46,72] name="oklch" name[46,51]
          value[0]: Number[52,58] value=0.6322 value[52,58]
          value[1]: Whitespace[58,59] value=" "
          value[2]: Number[59,65] value=0.2577 value[59,65]
          value[3]: Whitespace[65,66] value=" "
          value[4]: Number[66,71] value=29.23 value[66,71]
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(hwb(120 20% 30%), oklch(0.6322 0.2577 29.23));
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(hwb(120 20% 30%),oklch(.6322 .2577 29.23))}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]}}: code

```
a{background:linear-gradient(hwb(120 20% 30%),#ff0704);background:linear-gradient(hwb(120 20% 30%),color(display-p3 .923508 .207882 .145098));background:linear-gradient(hwb(120 20% 30%),oklch(.6322 .2577 29.23))}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(hwb(120 20% 30%),oklch(0.6322 0.2577 29.23))}
```
