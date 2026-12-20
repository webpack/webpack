## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] function[12,17|12,16] number[17,20]integer delim[20,21] number[21,22]integer right-parenthesis[22,23] whitespace[23,24] percentage[24,27|24,26]integer whitespace[27,28] percentage[28,31|28,30]integer right-parenthesis[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="color" name[2,7] value[8,32]
      value: Function[8,32] name="hsl" name[8,11]
        value[0]: Function[12,23] name="calc" name[12,16]
          value[0]: Number[17,20] value=360 integer value[17,20]
          value[1]: Delim[20,21] value="/"
          value[2]: Number[21,22] value=7 integer value[21,22]
        value[1]: Whitespace[23,24] value=" "
        value[2]: Percentage[24,27] value=50 integer value[24,26]
        value[3]: Whitespace[27,28] value=" "
        value[4]: Percentage[28,31] value=50 integer value[28,30]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsl(calc(360/7) 50% 50%);
}

```

## prints {"mode":"minify"}: code

```
a{color:#bfad40}
```

## prints {"mode":"copy"}: code

```
a{color:hsl(calc(360/7) 50% 50%)}
```
