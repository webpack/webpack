## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,16] whitespace[16,17] function[17,23|17,22] ident[23,33] whitespace[33,34] number[34,37]number whitespace[37,38] number[38,41]number whitespace[41,42] number[42,45]number right-parenthesis[45,46] whitespace[46,47] ident[47,48] whitespace[48,49] ident[49,50] whitespace[50,51] ident[51,52] right-parenthesis[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[1,54]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,53] name="color" name[2,7] value[8,53]
      value: Function[8,53] name="rgb" name[8,11]
        value[0]: Ident[12,16] value="from"
        value[1]: Whitespace[16,17] value=" "
        value[2]: Function[17,46] name="color" name[17,22]
          value[0]: Ident[23,33] value="display-p3"
          value[1]: Whitespace[33,34] value=" "
          value[2]: Number[34,37] value=0.2 value[34,37]
          value[3]: Whitespace[37,38] value=" "
          value[4]: Number[38,41] value=0.5 value[38,41]
          value[5]: Whitespace[41,42] value=" "
          value[6]: Number[42,45] value=0.6 value[42,45]
        value[3]: Whitespace[46,47] value=" "
        value[4]: Ident[47,48] value="r"
        value[5]: Whitespace[48,49] value=" "
        value[6]: Ident[49,50] value="g"
        value[7]: Whitespace[50,51] value=" "
        value[8]: Ident[51,52] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(from color(display-p3 0.2 0.5 0.6) r g b);
}

```

## prints {"mode":"minify"}: code

```
a{color:rgb(from color(display-p3 .2 .5 .6) r g b)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a{color:#00829c;color:rgb(from color(display-p3 .2 .5 .6) r g b)}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(from color(display-p3 0.2 0.5 0.6) r g b)}
```
