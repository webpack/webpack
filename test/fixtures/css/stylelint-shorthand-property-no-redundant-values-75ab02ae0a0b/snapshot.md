## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,17] colon[17,18] whitespace[18,19] function[19,23|19,22] ident[23,28] right-parenthesis[28,29] whitespace[29,30] function[30,34|30,33] ident[34,39] right-parenthesis[39,40] whitespace[40,41] delim[41,42] whitespace[42,43] function[43,47|43,46] ident[47,52] right-parenthesis[52,53] whitespace[53,54] function[54,58|54,57] ident[58,63] right-parenthesis[63,64] semicolon[64,65] whitespace[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,67] block[2,67]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,64] name="border-radius" name[4,17] value[19,64]
      value[0]: Function[19,29] name="var" name[19,22]
        value: Ident[23,28] value="--foo"
      value[1]: Whitespace[29,30] value=" "
      value[2]: Function[30,40] name="var" name[30,33]
        value: Ident[34,39] value="--foo"
      value[3]: Whitespace[40,41] value=" "
      value[4]: Delim[41,42] value="/"
      value[5]: Whitespace[42,43] value=" "
      value[6]: Function[43,53] name="var" name[43,46]
        value: Ident[47,52] value="--foo"
      value[7]: Whitespace[53,54] value=" "
      value[8]: Function[54,64] name="var" name[54,57]
        value: Ident[58,63] value="--foo"
```

## prints {"mode":"beautify"}: code

```
a {
  border-radius: var(--foo) var(--foo) / var(--foo) var(--foo);
}

```

## prints {"mode":"minify"}: code

```
a{border-radius:var(--foo)var(--foo)/var(--foo)var(--foo)}
```

## prints {"mode":"copy"}: code

```
a { border-radius: var(--foo) var(--foo) / var(--foo) var(--foo); }
```
