## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] number[12,13]integer whitespace[13,14] number[14,15]integer whitespace[15,16] number[16,17]integer delim[17,18] function[18,23|18,22] number[23,24]integer delim[24,25] number[25,26]integer right-parenthesis[26,27] right-parenthesis[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="color" name[2,7] value[8,28]
      value: Function[8,28] name="rgb" name[8,11]
        value[0]: Number[12,13] value=0 integer value[12,13]
        value[1]: Whitespace[13,14] value=" "
        value[2]: Number[14,15] value=0 integer value[14,15]
        value[3]: Whitespace[15,16] value=" "
        value[4]: Number[16,17] value=0 integer value[16,17]
        value[5]: Delim[17,18] value="/"
        value[6]: Function[18,27] name="calc" name[18,22]
          value[0]: Number[23,24] value=1 integer value[23,24]
          value[1]: Delim[24,25] value="/"
          value[2]: Number[25,26] value=3 integer value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(0 0 0 / calc(1/3));
}

```

## prints {"mode":"minify"}: code

```
a{color:#0005}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(0 0 0/calc(1/3))}
```
