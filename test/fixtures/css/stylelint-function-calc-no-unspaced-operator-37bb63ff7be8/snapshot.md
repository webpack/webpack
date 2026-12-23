## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] number[15,17]integer number[17,19]integer comma[19,20] whitespace[20,21] number[21,24]number right-parenthesis[24,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,25] name="scale" name[4,9] value[11,25]
      value: Function[11,25] name="rem" name[11,14]
        value[0]: Number[15,17] value=10 integer value[15,17]
        value[1]: Number[17,19] value=2 integer value[17,19]
        value[2]: Comma[19,20] value=","
        value[3]: Whitespace[20,21] value=" "
        value[4]: Number[21,24] value=1.7 value[21,24]
```

## prints {"mode":"beautify"}: code

```
a {
  scale: rem(10 +2, 1.7);
}

```

## prints {"mode":"minify"}: code

```
a{scale:rem(10 2,1.7)}
```

## prints {"mode":"copy"}: code

```
a { scale: rem(10+2, 1.7); }
```
