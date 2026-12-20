## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,16] whitespace[16,17] ident[17,30] whitespace[30,31] ident[31,32] whitespace[32,33] function[33,38|33,37] ident[38,39] whitespace[39,40] delim[40,41] whitespace[41,42] number[42,43]integer right-parenthesis[43,44] whitespace[44,45] ident[45,46] right-parenthesis[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[1,48]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,47] name="color" name[2,7] value[8,47]
      value: Function[8,47] name="rgb" name[8,11]
        value[0]: Ident[12,16] value="from"
        value[1]: Whitespace[16,17] value=" "
        value[2]: Ident[17,30] value="rebeccapurple"
        value[3]: Whitespace[30,31] value=" "
        value[4]: Ident[31,32] value="r"
        value[5]: Whitespace[32,33] value=" "
        value[6]: Function[33,44] name="calc" name[33,37]
          value[0]: Ident[38,39] value="g"
          value[1]: Whitespace[39,40] value=" "
          value[2]: Delim[40,41] value="*"
          value[3]: Whitespace[41,42] value=" "
          value[4]: Number[42,43] value=2 integer value[42,43]
        value[7]: Whitespace[44,45] value=" "
        value[8]: Ident[45,46] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(from rebeccapurple r calc(g * 2) b);
}

```

## prints {"mode":"minify"}: code

```
a{color:#669}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(from rebeccapurple r calc(g * 2) b)}
```
