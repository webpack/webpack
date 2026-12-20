## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] function[16,20|16,19] ident[20,25] right-parenthesis[25,26] comma[26,27] whitespace[27,28] function[28,32|28,31] ident[32,37] right-parenthesis[37,38] comma[38,39] whitespace[39,40] function[40,44|40,43] ident[44,49] right-parenthesis[49,50] comma[50,51] whitespace[51,52] function[52,56|52,55] ident[56,63] right-parenthesis[63,64] right-parenthesis[64,65] whitespace[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,67] block[2,67]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,66] name="color" name[4,9] value[11,65]
      value: Function[11,65] name="hsla" name[11,15]
        value[0]: Function[16,26] name="var" name[16,19]
          value: Ident[20,25] value="--hue"
        value[1]: Comma[26,27] value=","
        value[2]: Whitespace[27,28] value=" "
        value[3]: Function[28,38] name="var" name[28,31]
          value: Ident[32,37] value="--sat"
        value[4]: Comma[38,39] value=","
        value[5]: Whitespace[39,40] value=" "
        value[6]: Function[40,50] name="var" name[40,43]
          value: Ident[44,49] value="--sat"
        value[7]: Comma[50,51] value=","
        value[8]: Whitespace[51,52] value=" "
        value[9]: Function[52,64] name="var" name[52,55]
          value: Ident[56,63] value="--alpha"
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsla(var(--hue), var(--sat), var(--sat), var(--alpha));
}

```

## prints {"mode":"minify"}: code

```
a{color:hsla(var(--hue),var(--sat),var(--sat),var(--alpha))}
```

## prints {"mode":"copy"}: code

```
a { color: hsla(var(--hue), var(--sat), var(--sat), var(--alpha)) }
```
