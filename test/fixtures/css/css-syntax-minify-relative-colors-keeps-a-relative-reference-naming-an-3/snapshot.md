## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,16] whitespace[16,17] ident[17,20] whitespace[20,21] function[21,25|21,24] ident[25,26] comma[26,27] number[27,28]integer right-parenthesis[28,29] whitespace[29,30] ident[30,31] whitespace[31,32] ident[32,33] right-parenthesis[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,34] name="color" name[2,7] value[8,34]
      value: Function[8,34] name="rgb" name[8,11]
        value[0]: Ident[12,16] value="from"
        value[1]: Whitespace[16,17] value=" "
        value[2]: Ident[17,20] value="red"
        value[3]: Whitespace[20,21] value=" "
        value[4]: Function[21,29] name="min" name[21,24]
          value[0]: Ident[25,26] value="r"
          value[1]: Comma[26,27] value=","
          value[2]: Number[27,28] value=2 integer value[27,28]
        value[5]: Whitespace[29,30] value=" "
        value[6]: Ident[30,31] value="g"
        value[7]: Whitespace[31,32] value=" "
        value[8]: Ident[32,33] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(from red min(r, 2) g b);
}

```

## prints {"mode":"minify"}: code

```
a{color:rgb(from red min(r,2) g b)}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(from red min(r,2) g b)}
```
