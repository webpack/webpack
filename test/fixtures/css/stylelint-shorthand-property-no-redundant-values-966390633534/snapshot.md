## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] percentage[12,16|12,15]integer whitespace[16,17] percentage[17,21|17,20]integer whitespace[21,22] percentage[22,26|22,25]integer whitespace[26,27] percentage[27,31|27,30]integer semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="margin" name[4,10] value[12,31]
      value[0]: Percentage[12,16] value=100 integer value[12,15]
      value[1]: Whitespace[16,17] value=" "
      value[2]: Percentage[17,21] value=100 integer value[17,20]
      value[3]: Whitespace[21,22] value=" "
      value[4]: Percentage[22,26] value=100 integer value[22,25]
      value[5]: Whitespace[26,27] value=" "
      value[6]: Percentage[27,31] value=100 integer value[27,30]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 100% 100% 100% 100%;
}

```

## prints {"mode":"minify"}: code

```
a{margin:100%}
```

## prints {"mode":"copy"}: code

```
a { margin: 100% 100% 100% 100%; }
```
