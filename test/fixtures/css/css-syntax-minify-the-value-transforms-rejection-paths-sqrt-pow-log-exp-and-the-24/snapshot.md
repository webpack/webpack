## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] number[9,14]number whitespace[14,15] delim[15,16] whitespace[16,17] number[17,22]number right-parenthesis[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="x" name[2,3] value[4,23]
      value: Function[4,23] name="calc" name[4,8]
        value[0]: Number[9,14] value=1e+308 value[9,14]
        value[1]: Whitespace[14,15] value=" "
        value[2]: Delim[15,16] value="+"
        value[3]: Whitespace[16,17] value=" "
        value[4]: Number[17,22] value=1e+308 value[17,22]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(1e308 + 1e308);
}

```

## prints {"mode":"minify"}: code

```
a{x:calc(1e308 + 1e308)}
```

## prints {"mode":"copy"}: code

```
a{x:calc(1e308 + 1e308)}
```
