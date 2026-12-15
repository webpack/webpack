## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] percentage[12,15|12,14]integer comma[15,16] percentage[16,20|16,19]integer comma[20,21] number[21,23]integer right-parenthesis[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="color" name[2,7] value[8,24]
      value: Function[8,24] name="rgb" name[8,11]
        value[0]: Percentage[12,15] value=50 integer value[12,14]
        value[1]: Comma[15,16] value=","
        value[2]: Percentage[16,20] value=100 integer value[16,19]
        value[3]: Comma[20,21] value=","
        value[4]: Number[21,23] value=30 integer value[21,23]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(50%, 100%, 30);
}

```

## prints {"mode":"minify"}: code

```
a{color:rgb(50%,100%,30)}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(50%,100%,30)}
```
