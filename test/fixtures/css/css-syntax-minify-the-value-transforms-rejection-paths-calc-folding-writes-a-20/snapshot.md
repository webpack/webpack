## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] function[14,19|14,18] number[19,20]integer whitespace[20,21] delim[21,22] whitespace[22,23] number[23,24]integer right-parenthesis[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="font-weight" name[2,13] value[14,25]
      value: Function[14,25] name="calc" name[14,18]
        value[0]: Number[19,20] value=1 integer value[19,20]
        value[1]: Whitespace[20,21] value=" "
        value[2]: Delim[21,22] value="-"
        value[3]: Whitespace[22,23] value=" "
        value[4]: Number[23,24] value=1 integer value[23,24]
```

## prints {"mode":"beautify"}: code

```
a {
  font-weight: calc(1 - 1);
}

```

## prints {"mode":"minify"}: code

```
a{font-weight:calc(0)}
```

## prints {"mode":"copy"}: code

```
a{font-weight:calc(1 - 1)}
```
