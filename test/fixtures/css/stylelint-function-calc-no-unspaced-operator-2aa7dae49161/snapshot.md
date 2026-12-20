## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,21|16,20] function[21,25|21,24] ident[25,40] right-parenthesis[40,41] whitespace[41,42] delim[42,43] whitespace[43,46] function[46,50|46,49] ident[50,71] right-parenthesis[71,72] right-parenthesis[72,73] semicolon[73,74] whitespace[74,75] right-curly-bracket[75,76] end=76
```

## parses: tree

```
Stylesheet[0,76]
  rules: QualifiedRule[0,76] block[2,76]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,73] name="margin-top" name[4,14] value[16,73]
      value: Function[16,73] name="calc" name[16,20]
        value[0]: Function[21,41] name="var" name[21,24]
          value: Ident[25,40] value="--some-variable"
        value[1]: Whitespace[41,42] value=" "
        value[2]: Delim[42,43] value="+"
        value[3]: Whitespace[43,46] value="\n  "
        value[4]: Function[46,72] name="var" name[46,49]
          value: Ident[50,71] value="--some-other-variable"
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
a { margin-top: calc(var(--some-variable) +
  var(--some-other-variable)); }
```
