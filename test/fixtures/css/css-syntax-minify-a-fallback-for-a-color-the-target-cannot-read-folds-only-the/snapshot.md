## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] function[19,35|19,34] function[35,39|35,38] number[39,42]integer whitespace[42,43] percentage[43,46|43,45]integer whitespace[46,47] percentage[47,50|47,49]integer right-parenthesis[50,51] comma[51,52] function[52,58|52,57] number[58,61]number whitespace[61,62] number[62,65]number whitespace[65,66] number[66,68]integer right-parenthesis[68,69] right-parenthesis[69,70] right-curly-bracket[70,71] end=71
```

## parses: tree

```
Stylesheet[0,71]
  rules: QualifiedRule[0,71] block[1,71]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,70] name="background-image" name[2,18] value[19,70]
      value: Function[19,70] name="linear-gradient" name[19,34]
        value[0]: Function[35,51] name="hwb" name[35,38]
          value[0]: Number[39,42] value=120 integer value[39,42]
          value[1]: Whitespace[42,43] value=" "
          value[2]: Percentage[43,46] value=20 integer value[43,45]
          value[3]: Whitespace[46,47] value=" "
          value[4]: Percentage[47,50] value=30 integer value[47,49]
        value[1]: Comma[51,52] value=","
        value[2]: Function[52,69] name="oklch" name[52,57]
          value[0]: Number[58,61] value=0.7 value[58,61]
          value[1]: Whitespace[61,62] value=" "
          value[2]: Number[62,65] value=0.1 value[62,65]
          value[3]: Whitespace[65,66] value=" "
          value[4]: Number[66,68] value=20 integer value[66,68]
```

## prints {"mode":"beautify"}: code

```
a {
  background-image: linear-gradient(hwb(120 20% 30%), oklch(0.7 0.1 20));
}

```

## prints {"mode":"minify"}: code

```
a{background-image:linear-gradient(hwb(120 20% 30%),oklch(.7 .1 20))}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 105"]}}: code

```
a{background-image:linear-gradient(hwb(120 20% 30%),#d68585);background-image:linear-gradient(hwb(120 20% 30%),oklch(.7 .1 20))}
```

## prints {"mode":"copy"}: code

```
a{background-image:linear-gradient(hwb(120 20% 30%),oklch(0.7 0.1 20))}
```
