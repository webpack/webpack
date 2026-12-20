## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] ident[5,8] right-parenthesis[8,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] colon[20,21] function[21,25|21,24] ident[25,28] right-parenthesis[28,29] left-curly-bracket[29,30] ident[30,35] colon[35,36] ident[36,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules[0]: QualifiedRule[0,20] block[9,20]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,9] name="dir" name[1,4]
      value: Ident[5,8] value="rtl"
    declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
      value: Ident[16,19] value="red"
  rules[1]: QualifiedRule[20,41] block[29,41]
    prelude[0]: Colon[20,21] value=":"
    prelude[1]: Function[21,29] name="dir" name[21,24]
      value: Ident[25,28] value="ltr"
    declarations: Declaration[30,40] name="color" name[30,35] value[36,40]
      value: Ident[36,40] value="blue"
```

## prints {"mode":"beautify"}: code

```
:dir(rtl) {
  color: red;
}
:dir(ltr) {
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
:dir(rtl){color:red}:dir(ltr){color:blue}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 40"]}}: code

```
:-moz-dir(rtl){color:red}:dir(rtl){color:red}:-moz-dir(ltr){color:blue}:dir(ltr){color:blue}
```

## prints {"mode":"copy"}: code

```
:dir(rtl){color:red}:dir(ltr){color:blue}
```
