## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] function[12,17|12,16] number[17,20]integer delim[20,21] number[21,22]integer right-parenthesis[22,23] whitespace[23,24] number[24,25]integer whitespace[25,26] number[26,27]integer right-parenthesis[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="color" name[2,7] value[8,28]
      value: Function[8,28] name="rgb" name[8,11]
        value[0]: Function[12,23] name="calc" name[12,16]
          value[0]: Number[17,20] value=255 integer value[17,20]
          value[1]: Delim[20,21] value="/"
          value[2]: Number[21,22] value=7 integer value[21,22]
        value[1]: Whitespace[23,24] value=" "
        value[2]: Number[24,25] value=0 integer value[24,25]
        value[3]: Whitespace[25,26] value=" "
        value[4]: Number[26,27] value=0 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(calc(255/7) 0 0);
}

```

## prints {"mode":"minify"}: code

```
a{color:#240000}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(calc(255/7) 0 0)}
```
