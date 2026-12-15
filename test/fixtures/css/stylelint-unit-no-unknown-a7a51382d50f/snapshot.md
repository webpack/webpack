## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,22|15,21] dimension[22,31|22,28|28,31]number right-parenthesis[31,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="transform" name[4,13] value[15,32]
      value: Function[15,32] name="rotate" name[15,21]
        value: Dimension[22,31] name="rad" value=1.5708 name[28,31] value[22,28]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: rotate(1.5708rad);
}

```

## prints {"mode":"minify"}: code

```
a{transform:rotate(1.5708rad)}
```

## prints {"mode":"copy"}: code

```
a { transform: rotate(1.5708rad); }
```
