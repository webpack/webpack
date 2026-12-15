## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,16] whitespace[16,17] ident[17,20] whitespace[20,21] function[21,26|21,25] ident[26,27] whitespace[27,28] delim[28,29] whitespace[29,30] number[30,32]integer right-parenthesis[32,33] whitespace[33,34] ident[34,35] whitespace[35,36] ident[36,37] right-parenthesis[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,38] name="color" name[2,7] value[8,38]
      value: Function[8,38] name="rgb" name[8,11]
        value[0]: Ident[12,16] value="from"
        value[1]: Whitespace[16,17] value=" "
        value[2]: Ident[17,20] value="red"
        value[3]: Whitespace[20,21] value=" "
        value[4]: Function[21,33] name="calc" name[21,25]
          value[0]: Ident[26,27] value="r"
          value[1]: Whitespace[27,28] value=" "
          value[2]: Delim[28,29] value="-"
          value[3]: Whitespace[29,30] value=" "
          value[4]: Number[30,32] value=50 integer value[30,32]
        value[5]: Whitespace[33,34] value=" "
        value[6]: Ident[34,35] value="g"
        value[7]: Whitespace[35,36] value=" "
        value[8]: Ident[36,37] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(from red calc(r - 50) g b);
}

```

## prints {"mode":"minify"}: code

```
a{color:#cd0000}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(from red calc(r - 50) g b)}
```
