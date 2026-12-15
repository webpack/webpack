## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] percentage[15,21|15,20]number whitespace[21,22] number[22,27]number whitespace[27,28] number[28,31]integer delim[31,32] whitespace[32,33] percentage[33,37|33,36]integer right-parenthesis[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,39] name="color" name[4,9] value[11,38]
      value: Function[11,38] name="lch" name[11,14]
        value[0]: Percentage[15,21] value=56.29 value[15,20]
        value[1]: Whitespace[21,22] value=" "
        value[2]: Number[22,27] value=19.86 value[22,27]
        value[3]: Whitespace[27,28] value=" "
        value[4]: Number[28,31] value=200 integer value[28,31]
        value[5]: Delim[31,32] value="/"
        value[6]: Whitespace[32,33] value=" "
        value[7]: Percentage[33,37] value=100 integer value[33,36]
```

## prints {"mode":"beautify"}: code

```
a {
  color: lch(56.29% 19.86 200/ 100%);
}

```

## prints {"mode":"minify"}: code

```
a{color:lch(56.29% 19.86 200/ 100%)}
```

## prints {"mode":"copy"}: code

```
a { color: lch(56.29% 19.86 200/ 100%) }
```
