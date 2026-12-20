## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,22|15,21] number[22,23]integer right-parenthesis[23,24] semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,24] name="transform" name[4,13] value[15,24]
      value: Function[15,24] name="scaleX" name[15,21]
        value: Number[22,23] value=1 integer value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: scaleX(1);
}

```

## prints {"mode":"minify"}: code

```
a{transform:scaleX(1)}
```

## prints {"mode":"copy"}: code

```
a { transform: scaleX(1); }
```
