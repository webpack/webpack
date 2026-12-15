## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,16] whitespace[16,17] function[17,23|17,22] number[23,26]number whitespace[26,27] number[27,31]number whitespace[31,32] number[32,35]number right-parenthesis[35,36] whitespace[36,37] ident[37,38] whitespace[38,39] ident[39,40] whitespace[40,41] ident[41,42] right-parenthesis[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[1,44]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,43] name="color" name[2,7] value[8,43]
      value: Function[8,43] name="rgb" name[8,11]
        value[0]: Ident[12,16] value="from"
        value[1]: Whitespace[16,17] value=" "
        value[2]: Function[17,36] name="oklab" name[17,22]
          value[0]: Number[23,26] value=0.5 value[23,26]
          value[1]: Whitespace[26,27] value=" "
          value[2]: Number[27,31] value=0.05 value[27,31]
          value[3]: Whitespace[31,32] value=" "
          value[4]: Number[32,35] value=0.1 value[32,35]
        value[3]: Whitespace[36,37] value=" "
        value[4]: Ident[37,38] value="r"
        value[5]: Whitespace[38,39] value=" "
        value[6]: Ident[39,40] value="g"
        value[7]: Whitespace[40,41] value=" "
        value[8]: Ident[41,42] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(from oklab(0.5 0.05 0.1) r g b);
}

```

## prints {"mode":"minify"}: code

```
a{color:rgb(from oklab(.5 .05 .1) r g b)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a{color:#8f5305;color:rgb(from oklab(.5 .05 .1) r g b)}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(from oklab(0.5 0.05 0.1) r g b)}
```
