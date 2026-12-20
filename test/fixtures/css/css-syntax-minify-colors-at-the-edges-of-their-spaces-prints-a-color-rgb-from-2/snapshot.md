## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,16] whitespace[16,17] ident[17,20] whitespace[20,21] ident[21,22] whitespace[22,23] ident[23,24] whitespace[24,25] function[25,30|25,29] ident[30,31] whitespace[31,32] delim[32,33] whitespace[33,34] dimension[34,38|34,35|35,38]integer right-parenthesis[38,39] right-parenthesis[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[1,41]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,40] name="color" name[2,7] value[8,40]
      value: Function[8,40] name="rgb" name[8,11]
        value[0]: Ident[12,16] value="from"
        value[1]: Whitespace[16,17] value=" "
        value[2]: Ident[17,20] value="red"
        value[3]: Whitespace[20,21] value=" "
        value[4]: Ident[21,22] value="r"
        value[5]: Whitespace[22,23] value=" "
        value[6]: Ident[23,24] value="g"
        value[7]: Whitespace[24,25] value=" "
        value[8]: Function[25,39] name="calc" name[25,29]
          value[0]: Ident[30,31] value="b"
          value[1]: Whitespace[31,32] value=" "
          value[2]: Delim[32,33] value="+"
          value[3]: Whitespace[33,34] value=" "
          value[4]: Dimension[34,38] name="deg" value=1 integer name[35,38] value[34,35]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(from red r g calc(b + 1deg));
}

```

## prints {"mode":"minify"}: code

```
a{color:rgb(from red r g calc(b + 1deg))}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(from red r g calc(b + 1deg))}
```
