## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,5] ident[5,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] ident[9,14] colon[14,15] whitespace[15,16] warning[23,24]:newline-in-string bad-string[16,23|17,23] whitespace[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
  rules[1]: QualifiedRule[5,24] block[7,24]
    prelude[0]: Ident[5,6] value="b"
    prelude[1]: Whitespace[6,7] value=" "
    declarations: Declaration[9,24] name="color" name[9,14] value[16,23]
      value: BadString[16,23] value="'pink }" value[17,23]
```

## parses: errors

```
warning[23,24]:newline-in-string
```

## prints {"mode":"beautify"}: code

```
a {
}
b {
  color: 'pink }
;
}

```

## prints {"mode":"minify"}: code

```
b{color:'pink }
}
```

## prints {"mode":"copy"}: code

```
a {}
b { color: 'pink }

```
