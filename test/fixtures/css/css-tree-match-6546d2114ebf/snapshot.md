## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] number[9,10]integer whitespace[10,11] delim[11,12] whitespace[12,13] dimension[13,16|13,14|14,16]integer right-parenthesis[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="p" name[2,3] value[4,17]
      value: Function[4,17] name="calc" name[4,8]
        value[0]: Number[9,10] value=2 integer value[9,10]
        value[1]: Whitespace[10,11] value=" "
        value[2]: Delim[11,12] value="*"
        value[3]: Whitespace[12,13] value=" "
        value[4]: Dimension[13,16] name="fr" value=1 integer name[14,16] value[13,14]
```

## prints {"mode":"beautify"}: code

```
a {
  p: calc(2 * 1fr);
}

```

## prints {"mode":"minify"}: code

```
a{p:2fr}
```

## prints {"mode":"copy"}: code

```
a{p:calc(2 * 1fr)}
```
