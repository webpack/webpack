## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] number[8,9]integer comma[9,10] whitespace[10,11] number[11,12]integer comma[12,13] whitespace[13,14] number[14,15]integer comma[15,16] whitespace[16,17] number[17,18]integer right-parenthesis[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="p" name[2,3] value[4,19]
      value: Function[4,19] name="rgb" name[4,7]
        value[0]: Number[8,9] value=1 integer value[8,9]
        value[1]: Comma[9,10] value=","
        value[2]: Whitespace[10,11] value=" "
        value[3]: Number[11,12] value=2 integer value[11,12]
        value[4]: Comma[12,13] value=","
        value[5]: Whitespace[13,14] value=" "
        value[6]: Number[14,15] value=3 integer value[14,15]
        value[7]: Comma[15,16] value=","
        value[8]: Whitespace[16,17] value=" "
        value[9]: Number[17,18] value=1 integer value[17,18]
```

## prints {"mode":"beautify"}: code

```
a {
  p: rgb(1, 2, 3, 1);
}

```

## prints {"mode":"minify"}: code

```
a{p:#010203}
```

## prints {"mode":"copy"}: code

```
a{p:rgb(1, 2, 3, 1)}
```
