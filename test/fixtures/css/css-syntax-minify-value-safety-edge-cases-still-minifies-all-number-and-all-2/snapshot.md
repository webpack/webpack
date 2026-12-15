## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] percentage[12,16|12,15]integer comma[16,17] percentage[17,19|17,18]integer comma[19,20] percentage[20,22|20,21]integer right-parenthesis[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="color" name[2,7] value[8,23]
      value: Function[8,23] name="rgb" name[8,11]
        value[0]: Percentage[12,16] value=100 integer value[12,15]
        value[1]: Comma[16,17] value=","
        value[2]: Percentage[17,19] value=0 integer value[17,18]
        value[3]: Comma[19,20] value=","
        value[4]: Percentage[20,22] value=0 integer value[20,21]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(100%, 0%, 0%);
}

```

## prints {"mode":"minify"}: code

```
a{color:red}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(100%,0%,0%)}
```
