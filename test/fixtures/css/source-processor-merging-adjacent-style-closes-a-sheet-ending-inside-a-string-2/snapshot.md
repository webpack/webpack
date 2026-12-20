## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] warning[12,13]:newline-in-string bad-string[10,12|11,12] whitespace[12,13] right-curly-bracket[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] hash[22,26|23,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules[0]: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="content" name[2,9] value[10,12]
      value: BadString[10,12] value="\"x" value[11,12]
  rules[1]: QualifiedRule[14,27] block[15,27]
    prelude: Ident[14,15] value="b"
    declarations: Declaration[16,26] name="color" name[16,21] value[22,26]
      value: Hash[22,26] value="00f" name[23,26]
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
}
b {
  color: #00f;
}

```

## prints {"mode":"minify"}: code

```
a{content:"x
}b{color:#00f}
```

## prints {"mode":"copy"}: code

```
a{content:"x
}b{color:#00f}
```
