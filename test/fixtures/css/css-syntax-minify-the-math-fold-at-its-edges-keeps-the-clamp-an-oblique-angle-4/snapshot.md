## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,20] whitespace[20,21] function[21,26|21,25] dimension[26,32|26,29|29,32]integer right-parenthesis[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,33] name="font-style" name[2,12] value[13,33]
      value[0]: Ident[13,20] value="oblique"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Function[21,33] name="calc" name[21,25]
        value: Dimension[26,32] name="deg" value=100 integer name[29,32] value[26,29]
```

## prints {"mode":"beautify"}: code

```
a {
  font-style: oblique calc(100deg);
}

```

## prints {"mode":"minify"}: code

```
a{font-style:oblique calc(100deg)}
```

## prints {"mode":"copy"}: code

```
a{font-style:oblique calc(100deg)}
```
