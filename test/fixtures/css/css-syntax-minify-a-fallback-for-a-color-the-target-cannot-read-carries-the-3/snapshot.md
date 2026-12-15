## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] number[14,17]number whitespace[17,18] number[18,21]number whitespace[21,22] number[22,24]integer right-parenthesis[24,25] delim[25,26] ident[26,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,35] name="color" important name[2,7] value[8,25]
      value: Function[8,25] name="oklch" name[8,13]
        value[0]: Number[14,17] value=0.7 value[14,17]
        value[1]: Whitespace[17,18] value=" "
        value[2]: Number[18,21] value=0.1 value[18,21]
        value[3]: Whitespace[21,22] value=" "
        value[4]: Number[22,24] value=20 integer value[22,24]
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(0.7 0.1 20) !important;
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(.7 .1 20)!important}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{color:#d68585!important;color:oklch(.7 .1 20)!important}
```

## prints {"mode":"copy"}: code

```
a{color:oklch(0.7 0.1 20)!important}
```
