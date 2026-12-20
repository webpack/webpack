## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] number[14,20]number whitespace[20,21] number[21,27]number whitespace[27,28] number[28,33]number delim[33,34] number[34,36]number right-parenthesis[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,37] name="color" name[2,7] value[8,37]
      value: Function[8,37] name="oklch" name[8,13]
        value[0]: Number[14,20] value=0.6322 value[14,20]
        value[1]: Whitespace[20,21] value=" "
        value[2]: Number[21,27] value=0.2577 value[21,27]
        value[3]: Whitespace[27,28] value=" "
        value[4]: Number[28,33] value=29.23 value[28,33]
        value[5]: Delim[33,34] value="/"
        value[6]: Number[34,36] value=0.5 value[34,36]
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(0.6322 0.2577 29.23/0.5);
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(.6322 .2577 29.23/.5)}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]}}: code

```
a{color:#ff070480;color:color(display-p3 .923508 .207882 .145098/.5);color:oklch(.6322 .2577 29.23/.5)}
```

## prints {"mode":"copy"}: code

```
a{color:oklch(0.6322 0.2577 29.23/.5)}
```
