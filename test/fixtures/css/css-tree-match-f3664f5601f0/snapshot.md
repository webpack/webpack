## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] number[9,10]integer whitespace[10,11] delim[11,12] whitespace[12,13] number[13,14]integer right-parenthesis[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="p" name[2,3] value[4,15]
      value: Function[4,15] name="calc" name[4,8]
        value[0]: Number[9,10] value=2 integer value[9,10]
        value[1]: Whitespace[10,11] value=" "
        value[2]: Delim[11,12] value="*"
        value[3]: Whitespace[12,13] value=" "
        value[4]: Number[13,14] value=3 integer value[13,14]
```

## prints {"mode":"beautify"}: code

```
a {
  p: calc(2 * 3);
}

```

## prints {"mode":"minify"}: code

```
a{p:6}
```

## prints {"mode":"copy"}: code

```
a{p:calc(2 * 3)}
```
