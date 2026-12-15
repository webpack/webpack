## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] number[14,22]number whitespace[22,23] number[23,31]number whitespace[31,32] number[32,41]number right-parenthesis[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[1,43]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,42] name="color" name[2,7] value[8,42]
      value: Function[8,42] name="oklch" name[8,13]
        value[0]: Number[14,22] value=0.648574 value[14,22]
        value[1]: Whitespace[22,23] value=" "
        value[2]: Number[23,31] value=0.299485 value[23,31]
        value[3]: Whitespace[31,32] value=" "
        value[4]: Number[32,41] value=28.958137 value[32,41]
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(0.648574 0.299485 28.958137);
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(.648574 .299485 28.958137)}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]}}: code

```
a{color:red;color:color(display-p3 1 .00000360867 .00000153782);color:oklch(.648574 .299485 28.958137)}
```

## prints {"mode":"copy"}: code

```
a{color:oklch(0.648574 0.299485 28.958137)}
```
