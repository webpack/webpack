## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] number[15,20]number whitespace[20,21] number[21,26]number whitespace[26,27] number[27,30]integer delim[30,31] whitespace[31,32] percentage[32,36|32,35]integer right-parenthesis[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,38] name="color" name[4,9] value[11,37]
      value: Function[11,37] name="lch" name[11,14]
        value[0]: Number[15,20] value=56.29 value[15,20]
        value[1]: Whitespace[20,21] value=" "
        value[2]: Number[21,26] value=19.86 value[21,26]
        value[3]: Whitespace[26,27] value=" "
        value[4]: Number[27,30] value=200 integer value[27,30]
        value[5]: Delim[30,31] value="/"
        value[6]: Whitespace[31,32] value=" "
        value[7]: Percentage[32,36] value=100 integer value[32,35]
```

## prints {"mode":"beautify"}: code

```
a {
  color: lch(56.29 19.86 200/ 100%);
}

```

## prints {"mode":"minify"}: code

```
a{color:lch(56.29 19.86 200/ 100%)}
```

## prints {"mode":"copy"}: code

```
a { color: lch(56.29 19.86 200/ 100%) }
```
