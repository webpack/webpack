## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] number[10,11]integer comma[11,12] whitespace[12,13] number[13,14]integer comma[14,15] whitespace[15,16] number[16,17]integer right-parenthesis[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="p" name[2,3] value[4,18]
      value: Function[4,18] name="clamp" name[4,9]
        value[0]: Number[10,11] value=6 integer value[10,11]
        value[1]: Comma[11,12] value=","
        value[2]: Whitespace[12,13] value=" "
        value[3]: Number[13,14] value=7 integer value[13,14]
        value[4]: Comma[14,15] value=","
        value[5]: Whitespace[15,16] value=" "
        value[6]: Number[16,17] value=8 integer value[16,17]
```

## prints {"mode":"beautify"}: code

```
a {
  p: clamp(6, 7, 8);
}

```

## prints {"mode":"minify"}: code

```
a{p:7}
```

## prints {"mode":"copy"}: code

```
a{p:clamp(6, 7, 8)}
```
