## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] ident[17,22] comma[22,23] whitespace[23,24] function[24,26|24,25] percentage[26,29|26,28]integer right-parenthesis[29,30] right-parenthesis[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="color" name[4,9] value[11,31]
      value: Function[11,31] name="color" name[11,16]
        value[0]: Ident[17,22] value="black"
        value[1]: Comma[22,23] value=","
        value[2]: Whitespace[23,24] value=" "
        value[3]: Function[24,30] name="a" name[24,25]
          value: Percentage[26,29] value=50 integer value[26,28]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color(black, a(50%));
}

```

## prints {"mode":"minify"}: code

```
a{color:color(#000,a(50%))}
```

## prints {"mode":"copy"}: code

```
a { color: color(black, a(50%)) }
```
