## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] number[12,13]integer whitespace[13,14] comma[14,15] whitespace[15,16] number[16,17]integer whitespace[17,18] comma[18,19] whitespace[19,20] number[20,21]integer right-parenthesis[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="color" name[2,7] value[8,22]
      value: Function[8,22] name="rgb" name[8,11]
        value[0]: Number[12,13] value=1 integer value[12,13]
        value[1]: Whitespace[13,14] value=" "
        value[2]: Comma[14,15] value=","
        value[3]: Whitespace[15,16] value=" "
        value[4]: Number[16,17] value=2 integer value[16,17]
        value[5]: Whitespace[17,18] value=" "
        value[6]: Comma[18,19] value=","
        value[7]: Whitespace[19,20] value=" "
        value[8]: Number[20,21] value=3 integer value[20,21]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(1 , 2 , 3);
}
```

## prints {"mode":"minify"}: code

```
a{color:#010203}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(1 , 2 , 3)}
```
