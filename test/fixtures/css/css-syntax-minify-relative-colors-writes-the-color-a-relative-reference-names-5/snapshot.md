## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,16] whitespace[16,17] ident[17,20] whitespace[20,21] ident[21,22] whitespace[22,23] ident[23,24] whitespace[24,25] ident[25,26] delim[26,27] function[27,32|27,31] ident[32,37] whitespace[37,38] delim[38,39] whitespace[39,40] number[40,43]number right-parenthesis[43,44] right-parenthesis[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,45] name="color" name[2,7] value[8,45]
      value: Function[8,45] name="rgb" name[8,11]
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
        value[10]: Function[27,44] name="calc" name[27,31]
          value[0]: Ident[32,37] value="alpha"
          value[1]: Whitespace[37,38] value=" "
          value[2]: Delim[38,39] value="*"
          value[3]: Whitespace[39,40] value=" "
          value[4]: Number[40,43] value=0.5 value[40,43]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(from red r g b / calc(alpha * 0.5));
}

```

## prints {"mode":"minify"}: code

```
a{color:#ff000080}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(from red r g b/calc(alpha * 0.5))}
```
