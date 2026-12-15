## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] function[15,19|15,18] ident[19,30] right-parenthesis[30,31] whitespace[31,32] number[32,37]number whitespace[37,38] number[38,41]integer whitespace[41,42] delim[42,43] whitespace[43,44] percentage[44,48|44,47]integer right-parenthesis[48,49] whitespace[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[2,51]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,50] name="color" name[4,9] value[11,49]
      value: Function[11,49] name="lch" name[11,14]
        value[0]: Function[15,31] name="var" name[15,18]
          value: Ident[19,30] value="--lightness"
        value[1]: Whitespace[31,32] value=" "
        value[2]: Number[32,37] value=19.86 value[32,37]
        value[3]: Whitespace[37,38] value=" "
        value[4]: Number[38,41] value=200 integer value[38,41]
        value[5]: Whitespace[41,42] value=" "
        value[6]: Delim[42,43] value="/"
        value[7]: Whitespace[43,44] value=" "
        value[8]: Percentage[44,48] value=100 integer value[44,47]
```

## prints {"mode":"beautify"}: code

```
a {
  color: lch(var(--lightness) 19.86 200 / 100%);
}

```

## prints {"mode":"minify"}: code

```
a{color:lch(var(--lightness) 19.86 200 / 100%)}
```

## prints {"mode":"copy"}: code

```
a { color: lch(var(--lightness) 19.86 200 / 100%) }
```
