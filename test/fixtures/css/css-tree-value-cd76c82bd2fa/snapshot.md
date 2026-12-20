## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] number[8,11]integer comma[11,12] number[12,13]integer comma[13,14] number[14,15]integer right-parenthesis[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="p" name[2,3] value[4,16]
      value: Function[4,16] name="rgb" name[4,7]
        value[0]: Number[8,11] value=255 integer value[8,11]
        value[1]: Comma[11,12] value=","
        value[2]: Number[12,13] value=0 integer value[12,13]
        value[3]: Comma[13,14] value=","
        value[4]: Number[14,15] value=0 integer value[14,15]
```

## prints {"mode":"beautify"}: code

```
a {
  p: rgb(255, 0, 0);
}

```

## prints {"mode":"minify"}: code

```
a{p:red}
```

## prints {"mode":"copy"}: code

```
a{p:rgb(255,0,0)}
```
