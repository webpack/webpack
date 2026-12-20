## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,18|12,17] number[18,19]integer comma[19,20] whitespace[20,21] number[21,22]integer right-parenthesis[22,23] semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,23] name="rotate" name[4,10] value[12,23]
      value: Function[12,23] name="atan2" name[12,17]
        value[0]: Number[18,19] value=1 integer value[18,19]
        value[1]: Comma[19,20] value=","
        value[2]: Whitespace[20,21] value=" "
        value[3]: Number[21,22] value=1 integer value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  rotate: atan2(1, 1);
}

```

## prints {"mode":"minify"}: code

```
a{rotate:45deg}
```

## prints {"mode":"copy"}: code

```
a { rotate: atan2(1, 1); }
```
