## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] percentage[8,10|8,9]integer comma[10,11] whitespace[11,12] percentage[12,14|12,13]integer comma[14,15] whitespace[15,16] percentage[16,18|16,17]integer comma[18,19] whitespace[19,20] number[20,21]integer right-parenthesis[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="p" name[2,3] value[4,22]
      value: Function[4,22] name="rgb" name[4,7]
        value[0]: Percentage[8,10] value=1 integer value[8,9]
        value[1]: Comma[10,11] value=","
        value[2]: Whitespace[11,12] value=" "
        value[3]: Percentage[12,14] value=2 integer value[12,13]
        value[4]: Comma[14,15] value=","
        value[5]: Whitespace[15,16] value=" "
        value[6]: Percentage[16,18] value=3 integer value[16,17]
        value[7]: Comma[18,19] value=","
        value[8]: Whitespace[19,20] value=" "
        value[9]: Number[20,21] value=1 integer value[20,21]
```

## prints {"mode":"beautify"}: code

```
a {
  p: rgb(1%, 2%, 3%, 1);
}

```

## prints {"mode":"minify"}: code

```
a{p:#030508}
```

## prints {"mode":"copy"}: code

```
a{p:rgb(1%, 2%, 3%, 1)}
```
