## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,16] whitespace[16,17] function[17,23|17,22] number[23,26]number whitespace[26,27] number[27,30]number whitespace[30,31] number[31,34]integer right-parenthesis[34,35] whitespace[35,36] ident[36,37] whitespace[37,38] ident[38,39] whitespace[39,40] ident[40,41] right-parenthesis[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[1,43]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,42] name="color" name[2,7] value[8,42]
      value: Function[8,42] name="rgb" name[8,11]
        value[0]: Ident[12,16] value="from"
        value[1]: Whitespace[16,17] value=" "
        value[2]: Function[17,35] name="oklch" name[17,22]
          value[0]: Number[23,26] value=0.5 value[23,26]
          value[1]: Whitespace[26,27] value=" "
          value[2]: Number[27,30] value=0.1 value[27,30]
          value[3]: Whitespace[30,31] value=" "
          value[4]: Number[31,34] value=200 integer value[31,34]
        value[3]: Whitespace[35,36] value=" "
        value[4]: Ident[36,37] value="r"
        value[5]: Whitespace[37,38] value=" "
        value[6]: Ident[38,39] value="g"
        value[7]: Whitespace[39,40] value=" "
        value[8]: Ident[40,41] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(from oklch(0.5 0.1 200) r g b);
}

```

## prints {"mode":"minify"}: code

```
a{color:rgb(from oklch(.5 .1 200) r g b)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a{color:#00747a;color:rgb(from oklch(.5 .1 200) r g b)}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(from oklch(0.5 0.1 200) r g b)}
```
