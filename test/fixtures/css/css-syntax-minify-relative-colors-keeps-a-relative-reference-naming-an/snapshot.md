## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,16] whitespace[16,17] ident[17,20] whitespace[20,21] function[21,26|21,25] ident[26,27] delim[27,28] url[28,34|32,33] right-parenthesis[34,35] whitespace[35,36] ident[36,37] whitespace[37,38] ident[38,39] right-parenthesis[39,40] right-curly-bracket[40,41] end=41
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
        value[4]: Function[21,35] name="calc" name[21,25]
          value[0]: Ident[26,27] value="r"
          value[1]: Delim[27,28] value="*"
          value[2]: Url[28,34] value="x" value[32,33]
        value[5]: Whitespace[35,36] value=" "
        value[6]: Ident[36,37] value="g"
        value[7]: Whitespace[37,38] value=" "
        value[8]: Ident[38,39] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(from red calc(r*url(x)) g b);
}

```

## prints {"mode":"minify"}: code

```
a{color:rgb(from red calc(r*url(x)) g b)}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(from red calc(r*url(x)) g b)}
```
