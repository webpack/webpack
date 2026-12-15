## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,25|12,24] dimension[25,30|25,27|27,30]integer whitespace[30,31] delim[31,32] whitespace[32,33] dimension[33,37|33,35|35,37]integer right-parenthesis[37,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,38] name="margin" name[4,10] value[12,38]
      value: Function[12,38] name="-webkit-calc" name[12,24]
        value[0]: Dimension[25,30] name="pix" value=13 integer name[27,30] value[25,27]
        value[1]: Whitespace[30,31] value=" "
        value[2]: Delim[31,32] value="+"
        value[3]: Whitespace[32,33] value=" "
        value[4]: Dimension[33,37] name="px" value=10 integer name[35,37] value[33,35]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: -webkit-calc(13pix + 10px);
}

```

## prints {"mode":"minify"}: code

```
a{margin:-webkit-calc(13pix + 10px)}
```

## prints {"mode":"copy"}: code

```
a { margin: -webkit-calc(13pix + 10px); }
```
