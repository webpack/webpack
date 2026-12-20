## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] percentage[13,16|13,15]integer comma[16,17] percentage[17,20|17,19]integer comma[20,21] percentage[21,24|21,23]integer comma[24,25] number[25,27]number right-parenthesis[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="color" name[2,7] value[8,28]
      value: Function[8,28] name="rgba" name[8,12]
        value[0]: Percentage[13,16] value=50 integer value[13,15]
        value[1]: Comma[16,17] value=","
        value[2]: Percentage[17,20] value=50 integer value[17,19]
        value[3]: Comma[20,21] value=","
        value[4]: Percentage[21,24] value=50 integer value[21,23]
        value[5]: Comma[24,25] value=","
        value[6]: Number[25,27] value=0.5 value[25,27]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgba(50%, 50%, 50%, 0.5);
}

```

## prints {"mode":"minify"}: code

```
a{color:#80808080}
```

## prints {"mode":"copy"}: code

```
a{color:rgba(50%,50%,50%,.5)}
```
