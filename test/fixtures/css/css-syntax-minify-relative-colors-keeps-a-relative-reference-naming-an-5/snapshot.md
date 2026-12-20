## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,16] whitespace[16,17] ident[17,20] whitespace[20,21] function[21,26|21,25] ident[26,27] delim[27,28] dimension[28,31|28,29|29,31]integer right-parenthesis[31,32] whitespace[32,33] ident[33,34] whitespace[34,35] ident[35,36] right-parenthesis[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,37] name="color" name[2,7] value[8,37]
      value: Function[8,37] name="rgb" name[8,11]
        value[0]: Ident[12,16] value="from"
        value[1]: Whitespace[16,17] value=" "
        value[2]: Ident[17,20] value="red"
        value[3]: Whitespace[20,21] value=" "
        value[4]: Function[21,32] name="calc" name[21,25]
          value[0]: Ident[26,27] value="r"
          value[1]: Delim[27,28] value="*"
          value[2]: Dimension[28,31] name="px" value=1 integer name[29,31] value[28,29]
        value[5]: Whitespace[32,33] value=" "
        value[6]: Ident[33,34] value="g"
        value[7]: Whitespace[34,35] value=" "
        value[8]: Ident[35,36] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(from red calc(r*1px) g b);
}

```

## prints {"mode":"minify"}: code

```
a{color:rgb(from red calc(r*1px) g b)}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(from red calc(r*1px) g b)}
```
