## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,26] comma[26,27] function[27,33|27,32] number[33,36]number whitespace[36,37] number[37,40]number whitespace[40,41] number[41,43]integer right-parenthesis[43,44] comma[44,45] ident[45,48] right-parenthesis[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[1,50]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,49] name="color" name[2,7] value[8,49]
      value: Function[8,49] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,26] value="oklch"
        value[3]: Comma[26,27] value=","
        value[4]: Function[27,44] name="oklch" name[27,32]
          value[0]: Number[33,36] value=0.7 value[33,36]
          value[1]: Whitespace[36,37] value=" "
          value[2]: Number[37,40] value=0.1 value[37,40]
          value[3]: Whitespace[40,41] value=" "
          value[4]: Number[41,43] value=20 integer value[41,43]
        value[5]: Comma[44,45] value=","
        value[6]: Ident[45,48] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in oklch, oklch(0.7 0.1 20), red);
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in oklch,oklch(.7 .1 20),red)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{color:#ed5d5a;color:color-mix(in oklch,oklch(.7 .1 20),red)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a{color:#ed5d5a;color:color-mix(in oklch,oklch(.7 .1 20),red)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in oklch,oklch(0.7 0.1 20),red)}
```
