## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] percentage[17,23|17,22]number whitespace[23,24] number[24,27]number whitespace[27,28] number[28,31]integer right-parenthesis[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="color" name[4,9] value[11,32]
      value: Function[11,32] name="oklch" name[11,16]
        value[0]: Percentage[17,23] value=56.29 value[17,22]
        value[1]: Whitespace[23,24] value=" "
        value[2]: Number[24,27] value=0.1 value[24,27]
        value[3]: Whitespace[27,28] value=" "
        value[4]: Number[28,31] value=241 integer value[28,31]
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(56.29% 0.1 241);
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(56.29% .1 241)}
```

## prints {"mode":"copy"}: code

```
a { color: oklch(56.29% 0.1 241) }
```
