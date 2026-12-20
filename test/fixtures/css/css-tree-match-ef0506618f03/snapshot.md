## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] number[8,9]integer comma[9,10] whitespace[10,11] number[11,12]integer whitespace[12,13] number[13,14]integer right-parenthesis[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="p" name[2,3] value[4,15]
      value: Function[4,15] name="rgb" name[4,7]
        value[0]: Number[8,9] value=1 integer value[8,9]
        value[1]: Comma[9,10] value=","
        value[2]: Whitespace[10,11] value=" "
        value[3]: Number[11,12] value=2 integer value[11,12]
        value[4]: Whitespace[12,13] value=" "
        value[5]: Number[13,14] value=3 integer value[13,14]
```

## prints {"mode":"beautify"}: code

```
a {
  p: rgb(1, 2 3);
}

```

## prints {"mode":"minify"}: code

```
a{p:rgb(1,2 3)}
```

## prints {"mode":"copy"}: code

```
a{p:rgb(1, 2 3)}
```
