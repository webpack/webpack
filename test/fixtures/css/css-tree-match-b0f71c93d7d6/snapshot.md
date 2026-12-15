## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] percentage[10,13|10,12]integer comma[13,14] whitespace[14,15] percentage[15,18|15,17]integer comma[18,19] whitespace[19,20] percentage[20,23|20,22]integer right-parenthesis[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="p" name[2,3] value[4,24]
      value: Function[4,24] name="clamp" name[4,9]
        value[0]: Percentage[10,13] value=50 integer value[10,12]
        value[1]: Comma[13,14] value=","
        value[2]: Whitespace[14,15] value=" "
        value[3]: Percentage[15,18] value=60 integer value[15,17]
        value[4]: Comma[18,19] value=","
        value[5]: Whitespace[19,20] value=" "
        value[6]: Percentage[20,23] value=70 integer value[20,22]
```

## prints {"mode":"beautify"}: code

```
a {
  p: clamp(50%, 60%, 70%);
}

```

## prints {"mode":"minify"}: code

```
a{p:clamp(50%,60%,70%)}
```

## prints {"mode":"copy"}: code

```
a{p:clamp(50%, 60%, 70%)}
```
