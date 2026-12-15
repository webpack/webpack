## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,16] whitespace[16,17] function[17,21|17,20] number[21,25]number whitespace[25,26] number[26,31]number whitespace[31,32] number[32,37]number right-parenthesis[37,38] whitespace[38,39] function[39,44|39,43] ident[44,45] delim[45,46] number[46,49]number right-parenthesis[49,50] whitespace[50,51] ident[51,52] whitespace[52,53] ident[53,54] right-parenthesis[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[1,56]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,55] name="color" name[2,7] value[8,55]
      value: Function[8,55] name="lab" name[8,11]
        value[0]: Ident[12,16] value="from"
        value[1]: Whitespace[16,17] value=" "
        value[2]: Function[17,38] name="rgb" name[17,20]
          value[0]: Number[21,25] value=97.8 value[21,25]
          value[1]: Whitespace[25,26] value=" "
          value[2]: Number[26,31] value=212.1 value[26,31]
          value[3]: Whitespace[31,32] value=" "
          value[4]: Number[32,37] value=167.6 value[32,37]
        value[3]: Whitespace[38,39] value=" "
        value[4]: Function[39,50] name="calc" name[39,43]
          value[0]: Ident[44,45] value="l"
          value[1]: Delim[45,46] value="*"
          value[2]: Number[46,49] value=1.1 value[46,49]
        value[5]: Whitespace[50,51] value=" "
        value[6]: Ident[51,52] value="a"
        value[7]: Whitespace[52,53] value=" "
        value[8]: Ident[53,54] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  color: lab(from rgb(97.8 212.1 167.6) calc(l*1.1) a b);
}

```

## prints {"mode":"minify"}: code

```
a{color:lab(from rgb(97.8 212.1 167.6) calc(l*1.1) a b)}
```

## prints {"mode":"copy"}: code

```
a{color:lab(from rgb(97.8 212.1 167.6) calc(l*1.1) a b)}
```
