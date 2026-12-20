## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] number[8,9]integer comma[9,10] whitespace[10,11] number[11,12]integer comma[12,13] whitespace[13,14] number[14,15]integer right-parenthesis[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="p" name[2,3] value[4,16]
      value: Function[4,16] name="rgb" name[4,7]
        value[0]: Number[8,9] value=1 integer value[8,9]
        value[1]: Comma[9,10] value=","
        value[2]: Whitespace[10,11] value=" "
        value[3]: Number[11,12] value=2 integer value[11,12]
        value[4]: Comma[12,13] value=","
        value[5]: Whitespace[13,14] value=" "
        value[6]: Number[14,15] value=3 integer value[14,15]
```

## prints {"mode":"beautify"}: code

```
a {
  p: rgb(1, 2, 3);
}

```

## prints {"mode":"minify"}: code

```
a{p:#010203}
```

## prints {"mode":"copy"}: code

```
a{p:rgb(1, 2, 3)}
```
