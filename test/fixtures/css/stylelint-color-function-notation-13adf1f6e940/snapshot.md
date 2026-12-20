## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] function[15,19|15,18] ident[19,24] right-parenthesis[24,25] whitespace[25,26] delim[26,27] whitespace[27,28] number[28,31]number right-parenthesis[31,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="color" name[4,9] value[11,32]
      value: Function[11,32] name="rgb" name[11,14]
        value[0]: Function[15,25] name="var" name[15,18]
          value: Ident[19,24] value="--foo"
        value[1]: Whitespace[25,26] value=" "
        value[2]: Delim[26,27] value="/"
        value[3]: Whitespace[27,28] value=" "
        value[4]: Number[28,31] value=0.5 value[28,31]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(var(--foo) / 0.5);
}

```

## prints {"mode":"minify"}: code

```
a{color:rgb(var(--foo) / .5)}
```

## prints {"mode":"copy"}: code

```
a { color: rgb(var(--foo) / 0.5); }
```
