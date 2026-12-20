## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,16] whitespace[16,17] ident[17,20] whitespace[20,21] percentage[21,24|21,23]integer whitespace[24,25] ident[25,26] whitespace[26,27] ident[27,28] right-parenthesis[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="color" name[2,7] value[8,29]
      value: Function[8,29] name="rgb" name[8,11]
        value[0]: Ident[12,16] value="from"
        value[1]: Whitespace[16,17] value=" "
        value[2]: Ident[17,20] value="red"
        value[3]: Whitespace[20,21] value=" "
        value[4]: Percentage[21,24] value=50 integer value[21,23]
        value[5]: Whitespace[24,25] value=" "
        value[6]: Ident[25,26] value="g"
        value[7]: Whitespace[26,27] value=" "
        value[8]: Ident[27,28] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(from red 50% g b);
}

```

## prints {"mode":"minify"}: code

```
a{color:rgb(from red 50% g b)}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(from red 50% g b)}
```
