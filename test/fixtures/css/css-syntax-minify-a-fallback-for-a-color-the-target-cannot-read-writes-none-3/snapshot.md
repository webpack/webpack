## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,26] comma[26,27] function[27,33|27,32] number[33,36]number whitespace[36,37] number[37,40]number whitespace[40,41] number[41,43]integer right-parenthesis[43,44] comma[44,45] function[45,51|45,50] ident[51,55] whitespace[55,56] number[56,57]integer whitespace[57,58] number[58,59]integer whitespace[59,60] number[60,61]integer right-parenthesis[61,62] right-parenthesis[62,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: QualifiedRule[0,64] block[1,64]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,63] name="color" name[2,7] value[8,63]
      value: Function[8,63] name="color-mix" name[8,17]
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
        value[6]: Function[45,62] name="color" name[45,50]
          value[0]: Ident[51,55] value="--my"
          value[1]: Whitespace[55,56] value=" "
          value[2]: Number[56,57] value=1 integer value[56,57]
          value[3]: Whitespace[57,58] value=" "
          value[4]: Number[58,59] value=0 integer value[58,59]
          value[5]: Whitespace[59,60] value=" "
          value[6]: Number[60,61] value=0 integer value[60,61]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in oklch, oklch(0.7 0.1 20), color(--my 1 0 0));
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in oklch,oklch(.7 .1 20),color(--my 1 0 0))}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{color:color-mix(in oklch,oklch(.7 .1 20),color(--my 1 0 0))}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in oklch,oklch(0.7 0.1 20),color(--my 1 0 0))}
```
