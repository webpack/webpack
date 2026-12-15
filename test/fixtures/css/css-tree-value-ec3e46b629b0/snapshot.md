## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] percentage[9,11|9,10]integer whitespace[11,12] delim[12,13] whitespace[13,14] number[14,15]integer whitespace[15,16] delim[16,17] whitespace[17,18] dimension[18,21|18,19|19,21]integer right-parenthesis[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="p" name[2,3] value[4,22]
      value: Function[4,22] name="calc" name[4,8]
        value[0]: Percentage[9,11] value=1 integer value[9,10]
        value[1]: Whitespace[11,12] value=" "
        value[2]: Delim[12,13] value="+"
        value[3]: Whitespace[13,14] value=" "
        value[4]: Number[14,15] value=2 integer value[14,15]
        value[5]: Whitespace[15,16] value=" "
        value[6]: Delim[16,17] value="*"
        value[7]: Whitespace[17,18] value=" "
        value[8]: Dimension[18,21] name="em" value=3 integer name[19,21] value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  p: calc(1% + 2 * 3em);
}

```

## prints {"mode":"minify"}: code

```
a{p:calc(1% + 6em)}
```

## prints {"mode":"copy"}: code

```
a{p:calc(1% + 2 * 3em)}
```
