## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,17|4,16] number[17,18]integer whitespace[18,19] delim[19,20] whitespace[20,21] number[21,24]number right-parenthesis[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="p" name[2,3] value[4,25]
      value: Function[4,25] name="-webkit-calc" name[4,16]
        value[0]: Number[17,18] value=1 integer value[17,18]
        value[1]: Whitespace[18,19] value=" "
        value[2]: Delim[19,20] value="+"
        value[3]: Whitespace[20,21] value=" "
        value[4]: Number[21,24] value=1.5 value[21,24]
```

## prints {"mode":"beautify"}: code

```
a {
  p: -webkit-calc(1 + 1.5);
}

```

## prints {"mode":"minify"}: code

```
a{p:-webkit-calc(1 + 1.5)}
```

## prints {"mode":"copy"}: code

```
a{p:-webkit-calc(1 + 1.5)}
```
