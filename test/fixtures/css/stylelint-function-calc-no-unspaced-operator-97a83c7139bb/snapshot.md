## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,21|16,20] function[21,25|21,24] ident[25,40] right-parenthesis[40,41] whitespace[41,42] delim[42,43] whitespace[43,47] function[47,51|47,50] ident[51,72] right-parenthesis[72,73] right-parenthesis[73,74] semicolon[74,75] whitespace[75,76] right-curly-bracket[76,77] end=77
```

## parses: tree

```
length 633, sha256 3bb4f42dfccc22c9
Stylesheet[0,77]
  rules: QualifiedRule[0,77] block[2,77]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,74] name="margin-top" name[4,14
…
value[2]: Delim[42,43] value="+"
        value[3]: Whitespace[43,47] value="\r\n  "
        value[4]: Function[47,73] name="var" name[47,50]
          value: Ident[51,72] value="--some-other-variable"
```

## prints {"mode":"beautify"}: code

```
a {
  margin-top: calc(var(--some-variable) + var(--some-other-variable));
}

```

## prints {"mode":"minify"}: code

```
a{margin-top:calc(var(--some-variable) + var(--some-other-variable))}
```

## prints {"mode":"copy"}: code

```
"a { margin-top: calc(var(--some-variable) +\r\n  var(--some-other-variable)); }"
```
