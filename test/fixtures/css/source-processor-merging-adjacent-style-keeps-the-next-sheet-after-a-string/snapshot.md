## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] warning[12,13]:newline-in-string bad-string[10,12|11,12] whitespace[12,13] semicolon[13,14] ident[14,19] colon[19,20] ident[20,24] right-curly-bracket[24,25] ident[25,26] left-curly-bracket[26,27] ident[27,32] colon[32,33] ident[33,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules[0]: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,13] name="content" name[2,9] value[10,12]
      value: BadString[10,12] value="\"x" value[11,12]
    declarations[1]: Declaration[14,24] name="color" name[14,19] value[20,24]
      value: Ident[20,24] value="blue"
  rules[1]: QualifiedRule[25,37] block[26,37]
    prelude: Ident[25,26] value="b"
    declarations: Declaration[27,36] name="color" name[27,32] value[33,36]
      value: Ident[33,36] value="red"
```

## parses: errors

```
warning[12,13]:newline-in-string
```

## prints {"mode":"beautify"}: code

```
a {
  content: "x
;
  color: blue;
}
b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{content:"x
;color:blue}b{color:red}
```

## prints {"mode":"copy"}: code

```
"a{content:\"x\f;color:blue}b{color:red}"
```
