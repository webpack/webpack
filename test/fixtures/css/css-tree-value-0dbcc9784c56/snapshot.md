## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] number[8,10]integer comma[10,11] whitespace[11,12] number[12,14]integer comma[14,15] whitespace[15,16] number[16,18]integer right-parenthesis[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="p" name[2,3] value[4,19]
      value: Function[4,19] name="rgb" name[4,7]
        value[0]: Number[8,10] value=10 integer value[8,10]
        value[1]: Comma[10,11] value=","
        value[2]: Whitespace[11,12] value=" "
        value[3]: Number[12,14] value=10 integer value[12,14]
        value[4]: Comma[14,15] value=","
        value[5]: Whitespace[15,16] value=" "
        value[6]: Number[16,18] value=10 integer value[16,18]
```

## prints {"mode":"beautify"}: code

```
a {
  p: rgb(10, 10, 10);
}

```

## prints {"mode":"minify"}: code

```
a{p:#0a0a0a}
```

## prints {"mode":"copy"}: code

```
a{p:rgb(10, 10, 10)}
```
