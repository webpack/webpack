## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] percentage[8,10|8,9]integer comma[10,11] whitespace[11,12] percentage[12,14|12,13]integer comma[14,15] whitespace[15,16] percentage[16,18|16,17]integer right-parenthesis[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="p" name[2,3] value[4,19]
      value: Function[4,19] name="rgb" name[4,7]
        value[0]: Percentage[8,10] value=1 integer value[8,9]
        value[1]: Comma[10,11] value=","
        value[2]: Whitespace[11,12] value=" "
        value[3]: Percentage[12,14] value=2 integer value[12,13]
        value[4]: Comma[14,15] value=","
        value[5]: Whitespace[15,16] value=" "
        value[6]: Percentage[16,18] value=3 integer value[16,17]
```

## prints {"mode":"beautify"}: code

```
a {
  p: rgb(1%, 2%, 3%);
}

```

## prints {"mode":"minify"}: code

```
a{p:#030508}
```

## prints {"mode":"copy"}: code

```
a{p:rgb(1%, 2%, 3%)}
```
