## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] number[14,17]number whitespace[17,18] number[18,21]number whitespace[21,22] number[22,24]integer right-parenthesis[24,25] semicolon[25,26] ident[26,31] colon[31,32] function[32,38|32,37] number[38,41]number whitespace[41,42] number[42,45]number whitespace[45,46] number[46,48]integer right-parenthesis[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[1,50]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,25] name="color" name[2,7] value[8,25]
      value: Function[8,25] name="oklch" name[8,13]
        value[0]: Number[14,17] value=0.7 value[14,17]
        value[1]: Whitespace[17,18] value=" "
        value[2]: Number[18,21] value=0.1 value[18,21]
        value[3]: Whitespace[21,22] value=" "
        value[4]: Number[22,24] value=20 integer value[22,24]
    declarations[1]: Declaration[26,49] name="color" name[26,31] value[32,49]
      value: Function[32,49] name="oklch" name[32,37]
        value[0]: Number[38,41] value=0.7 value[38,41]
        value[1]: Whitespace[41,42] value=" "
        value[2]: Number[42,45] value=0.1 value[42,45]
        value[3]: Whitespace[45,46] value=" "
        value[4]: Number[46,48] value=20 integer value[46,48]
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(0.7 0.1 20);
  color: oklch(0.7 0.1 20);
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(.7 .1 20)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{color:#d68585;color:oklch(.7 .1 20)}
```

## prints {"mode":"copy"}: code

```
a{color:oklch(0.7 0.1 20);color:oklch(0.7 0.1 20)}
```
