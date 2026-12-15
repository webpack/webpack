## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,16] whitespace[16,17] ident[17,20] whitespace[20,21] function[21,26|21,25] ident[26,27] delim[27,28] number[28,29]integer right-parenthesis[29,30] whitespace[30,31] ident[31,32] whitespace[32,33] ident[33,34] right-parenthesis[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,35] name="color" name[2,7] value[8,35]
      value: Function[8,35] name="rgb" name[8,11]
        value[0]: Ident[12,16] value="from"
        value[1]: Whitespace[16,17] value=" "
        value[2]: Ident[17,20] value="red"
        value[3]: Whitespace[20,21] value=" "
        value[4]: Function[21,30] name="calc" name[21,25]
          value[0]: Ident[26,27] value="q"
          value[1]: Delim[27,28] value="*"
          value[2]: Number[28,29] value=2 integer value[28,29]
        value[5]: Whitespace[30,31] value=" "
        value[6]: Ident[31,32] value="g"
        value[7]: Whitespace[32,33] value=" "
        value[8]: Ident[33,34] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(from red calc(q*2) g b);
}

```

## prints {"mode":"minify"}: code

```
a{color:rgb(from red calc(q*2) g b)}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(from red calc(q*2) g b)}
```
