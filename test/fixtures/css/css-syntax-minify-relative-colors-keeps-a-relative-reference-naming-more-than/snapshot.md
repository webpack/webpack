## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,16] whitespace[16,17] ident[17,20] whitespace[20,21] ident[21,22] whitespace[22,23] ident[23,24] whitespace[24,25] ident[25,26] delim[26,27] number[27,28]integer whitespace[28,29] number[29,30]integer right-parenthesis[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,31] name="color" name[2,7] value[8,31]
      value: Function[8,31] name="rgb" name[8,11]
        value[0]: Ident[12,16] value="from"
        value[1]: Whitespace[16,17] value=" "
        value[2]: Ident[17,20] value="red"
        value[3]: Whitespace[20,21] value=" "
        value[4]: Ident[21,22] value="r"
        value[5]: Whitespace[22,23] value=" "
        value[6]: Ident[23,24] value="g"
        value[7]: Whitespace[24,25] value=" "
        value[8]: Ident[25,26] value="b"
        value[9]: Delim[26,27] value="/"
        value[10]: Number[27,28] value=1 integer value[27,28]
        value[11]: Whitespace[28,29] value=" "
        value[12]: Number[29,30] value=1 integer value[29,30]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(from red r g b/1 1);
}

```

## prints {"mode":"minify"}: code

```
a{color:rgb(from red r g b/1 1)}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(from red r g b/1 1)}
```
