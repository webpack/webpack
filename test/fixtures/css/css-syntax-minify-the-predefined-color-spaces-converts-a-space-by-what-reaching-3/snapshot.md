## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] ident[14,24] whitespace[24,25] number[25,28]number whitespace[28,29] number[29,32]number whitespace[32,33] number[33,36]number right-parenthesis[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,37] name="color" name[2,7] value[8,37]
      value: Function[8,37] name="color" name[8,13]
        value[0]: Ident[14,24] value="display-p3"
        value[1]: Whitespace[24,25] value=" "
        value[2]: Number[25,28] value=0.05 value[25,28]
        value[3]: Whitespace[28,29] value=" "
        value[4]: Number[29,32] value=0.06 value[29,32]
        value[5]: Whitespace[32,33] value=" "
        value[6]: Number[33,36] value=0.07 value[33,36]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color(display-p3 0.05 0.06 0.07);
}

```

## prints {"mode":"minify"}: code

```
a{color:#0c0f12}
```

## prints {"mode":"copy"}: code

```
a{color:color(display-p3 .05 .06 .07)}
```
