## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] percentage[8,11|8,10]integer comma[11,12] whitespace[12,13] percentage[13,16|13,15]integer right-parenthesis[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="p" name[2,3] value[4,17]
      value: Function[4,17] name="min" name[4,7]
        value[0]: Percentage[8,11] value=10 integer value[8,10]
        value[1]: Comma[11,12] value=","
        value[2]: Whitespace[12,13] value=" "
        value[3]: Percentage[13,16] value=20 integer value[13,15]
```

## prints {"mode":"beautify"}: code

```
a {
  p: min(10%, 20%);
}

```

## prints {"mode":"minify"}: code

```
a{p:min(10%,20%)}
```

## prints {"mode":"copy"}: code

```
a{p:min(10%, 20%)}
```
