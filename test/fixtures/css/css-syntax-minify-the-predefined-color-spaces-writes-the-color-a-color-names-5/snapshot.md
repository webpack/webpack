## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] ident[14,18] whitespace[18,19] number[19,20]integer whitespace[20,21] number[21,22]integer whitespace[22,23] number[23,24]integer delim[24,25] number[25,27]number right-parenthesis[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="color" name[2,7] value[8,28]
      value: Function[8,28] name="color" name[8,13]
        value[0]: Ident[14,18] value="srgb"
        value[1]: Whitespace[18,19] value=" "
        value[2]: Number[19,20] value=1 integer value[19,20]
        value[3]: Whitespace[20,21] value=" "
        value[4]: Number[21,22] value=0 integer value[21,22]
        value[5]: Whitespace[22,23] value=" "
        value[6]: Number[23,24] value=0 integer value[23,24]
        value[7]: Delim[24,25] value="/"
        value[8]: Number[25,27] value=0.5 value[25,27]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color(srgb 1 0 0/0.5);
}

```

## prints {"mode":"minify"}: code

```
a{color:#ff000080}
```

## prints {"mode":"copy"}: code

```
a{color:color(srgb 1 0 0/.5)}
```
