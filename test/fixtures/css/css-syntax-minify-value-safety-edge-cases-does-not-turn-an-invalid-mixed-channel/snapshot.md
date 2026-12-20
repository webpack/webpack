## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] percentage[12,15|12,14]integer comma[15,16] number[16,19]integer comma[19,20] number[20,22]integer right-parenthesis[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="color" name[2,7] value[8,23]
      value: Function[8,23] name="rgb" name[8,11]
        value[0]: Percentage[12,15] value=50 integer value[12,14]
        value[1]: Comma[15,16] value=","
        value[2]: Number[16,19] value=100 integer value[16,19]
        value[3]: Comma[19,20] value=","
        value[4]: Number[20,22] value=30 integer value[20,22]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(50%, 100, 30);
}

```

## prints {"mode":"minify"}: code

```
a{color:rgb(50%,100,30)}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(50%,100,30)}
```
