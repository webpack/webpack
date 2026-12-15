## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] function[18,23|18,22] dimension[23,26|23,24|24,26]integer right-parenthesis[26,27] whitespace[27,28] function[28,37|28,36] number[37,38]integer right-parenthesis[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,39] name="backdrop-filter" name[2,17] value[18,39]
      value[0]: Function[18,27] name="blur" name[18,22]
        value: Dimension[23,26] name="px" value=2 integer name[24,26] value[23,24]
      value[1]: Whitespace[27,28] value=" "
      value[2]: Function[28,39] name="saturate" name[28,36]
        value: Number[37,38] value=2 integer value[37,38]
```

## prints {"mode":"beautify"}: code

```
a {
  backdrop-filter: blur(2px) saturate(2);
}

```

## prints {"mode":"minify"}: code

```
a{backdrop-filter:blur(2px)saturate(2)}
```

## prints {"mode":"copy"}: code

```
a{backdrop-filter:blur(2px) saturate(2)}
```
