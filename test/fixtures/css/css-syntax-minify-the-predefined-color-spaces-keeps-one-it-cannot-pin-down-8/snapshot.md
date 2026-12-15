## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] ident[14,18] whitespace[18,19] number[19,20]integer whitespace[20,21] number[21,22]integer whitespace[22,23] number[23,24]integer whitespace[24,25] number[25,26]integer right-parenthesis[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="color" name[2,7] value[8,27]
      value: Function[8,27] name="color" name[8,13]
        value[0]: Ident[14,18] value="srgb"
        value[1]: Whitespace[18,19] value=" "
        value[2]: Number[19,20] value=1 integer value[19,20]
        value[3]: Whitespace[20,21] value=" "
        value[4]: Number[21,22] value=1 integer value[21,22]
        value[5]: Whitespace[22,23] value=" "
        value[6]: Number[23,24] value=1 integer value[23,24]
        value[7]: Whitespace[24,25] value=" "
        value[8]: Number[25,26] value=1 integer value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color(srgb 1 1 1 1);
}

```

## prints {"mode":"minify"}: code

```
a{color:color(srgb 1 1 1 1)}
```

## prints {"mode":"copy"}: code

```
a{color:color(srgb 1 1 1 1)}
```
