## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] number[9,10]integer whitespace[10,11] delim[11,12] whitespace[12,13] dimension[13,15|13,14|14,15]integer right-parenthesis[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="p" name[2,3] value[4,16]
      value: Function[4,16] name="calc" name[4,8]
        value[0]: Number[9,10] value=2 integer value[9,10]
        value[1]: Whitespace[10,11] value=" "
        value[2]: Delim[11,12] value="*"
        value[3]: Whitespace[12,13] value=" "
        value[4]: Dimension[13,15] name="s" value=1 integer name[14,15] value[13,14]
```

## prints {"mode":"beautify"}: code

```
a {
  p: calc(2 * 1s);
}

```

## prints {"mode":"minify"}: code

```
a{p:2s}
```

## prints {"mode":"copy"}: code

```
a{p:calc(2 * 1s)}
```
