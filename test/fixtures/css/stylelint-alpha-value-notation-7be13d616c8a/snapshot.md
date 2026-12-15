## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] ident[15,19] whitespace[19,20] function[20,24|20,23] number[24,27]integer whitespace[27,28] number[28,31]integer whitespace[31,32] number[32,35]integer whitespace[35,36] delim[36,37] whitespace[37,38] percentage[38,41|38,40]integer right-parenthesis[41,42] whitespace[42,43] number[43,44]integer whitespace[44,45] number[45,46]integer whitespace[46,47] number[47,48]integer whitespace[48,49] delim[49,50] whitespace[50,51] percentage[51,54|51,53]integer right-parenthesis[54,55] whitespace[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[2,57]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,56] name="color" name[4,9] value[11,55]
      value: Function[11,55] name="rgb" name[11,14]
        value[0]: Ident[15,19] value="from"
        value[1]: Whitespace[19,20] value=" "
        value[2]: Function[20,42] name="rgb" name[20,23]
          value[0]: Number[24,27] value=127 integer value[24,27]
          value[1]: Whitespace[27,28] value=" "
          value[2]: Number[28,31] value=127 integer value[28,31]
          value[3]: Whitespace[31,32] value=" "
          value[4]: Number[32,35] value=127 integer value[32,35]
          value[5]: Whitespace[35,36] value=" "
          value[6]: Delim[36,37] value="/"
          value[7]: Whitespace[37,38] value=" "
          value[8]: Percentage[38,41] value=25 integer value[38,40]
        value[3]: Whitespace[42,43] value=" "
        value[4]: Number[43,44] value=0 integer value[43,44]
        value[5]: Whitespace[44,45] value=" "
        value[6]: Number[45,46] value=0 integer value[45,46]
        value[7]: Whitespace[46,47] value=" "
        value[8]: Number[47,48] value=0 integer value[47,48]
        value[9]: Whitespace[48,49] value=" "
        value[10]: Delim[49,50] value="/"
        value[11]: Whitespace[50,51] value=" "
        value[12]: Percentage[51,54] value=50 integer value[51,53]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(from rgb(127 127 127 / 25%) 0 0 0 / 50%);
}

```

## prints {"mode":"minify"}: code

```
a{color:#00000080}
```

## prints {"mode":"copy"}: code

```
a { color: rgb(from rgb(127 127 127 / 25%) 0 0 0 / 50%) }
```
