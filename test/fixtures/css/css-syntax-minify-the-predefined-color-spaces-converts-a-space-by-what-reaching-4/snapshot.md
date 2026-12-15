## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] ident[14,24] whitespace[24,25] number[25,27]number whitespace[27,28] number[28,30]number whitespace[30,31] number[31,33]number right-parenthesis[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,34] name="color" name[2,7] value[8,34]
      value: Function[8,34] name="color" name[8,13]
        value[0]: Ident[14,24] value="display-p3"
        value[1]: Whitespace[24,25] value=" "
        value[2]: Number[25,27] value=0.6 value[25,27]
        value[3]: Whitespace[27,28] value=" "
        value[4]: Number[28,30] value=0.7 value[28,30]
        value[5]: Whitespace[30,31] value=" "
        value[6]: Number[31,33] value=0.8 value[31,33]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color(display-p3 0.6 0.7 0.8);
}

```

## prints {"mode":"minify"}: code

```
a{color:color(display-p3 .6 .7 .8)}
```

## prints {"mode":"copy"}: code

```
a{color:color(display-p3 .6 .7 .8)}
```
