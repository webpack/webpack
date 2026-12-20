## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] number[8,9]integer comma[9,10] whitespace[10,11] number[11,12]integer right-parenthesis[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="p" name[2,3] value[4,13]
      value: Function[4,13] name="min" name[4,7]
        value[0]: Number[8,9] value=2 integer value[8,9]
        value[1]: Comma[9,10] value=","
        value[2]: Whitespace[10,11] value=" "
        value[3]: Number[11,12] value=3 integer value[11,12]
```

## prints {"mode":"beautify"}: code

```
a {
  p: min(2, 3);
}

```

## prints {"mode":"minify"}: code

```
a{p:2}
```

## prints {"mode":"copy"}: code

```
a{p:min(2, 3)}
```
