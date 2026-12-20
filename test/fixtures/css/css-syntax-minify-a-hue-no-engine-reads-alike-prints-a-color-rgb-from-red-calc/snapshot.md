## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,16] whitespace[16,17] ident[17,20] whitespace[20,21] function[21,26|21,25] dimension[26,30|26,27|27,30]integer right-parenthesis[30,31] whitespace[31,32] ident[32,33] whitespace[33,34] ident[34,35] right-parenthesis[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,36] name="color" name[2,7] value[8,36]
      value: Function[8,36] name="rgb" name[8,11]
        value[0]: Ident[12,16] value="from"
        value[1]: Whitespace[16,17] value=" "
        value[2]: Ident[17,20] value="red"
        value[3]: Whitespace[20,21] value=" "
        value[4]: Function[21,31] name="calc" name[21,25]
          value: Dimension[26,30] name="deg" value=1 integer name[27,30] value[26,27]
        value[5]: Whitespace[31,32] value=" "
        value[6]: Ident[32,33] value="g"
        value[7]: Whitespace[33,34] value=" "
        value[8]: Ident[34,35] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(from red calc(1deg) g b);
}

```

## prints {"mode":"minify"}: code

```
a{color:rgb(from red 1deg g b)}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(from red calc(1deg) g b)}
```
