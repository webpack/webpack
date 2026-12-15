## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] ident[8,14] comma[14,15] whitespace[15,16] delim[16,17] ident[17,26] whitespace[26,27] left-parenthesis[27,28] right-parenthesis[28,29] right-parenthesis[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="p" name[2,3] value[4,30]
      value: Function[4,30] name="var" name[4,7]
        value[0]: Ident[8,14] value="--name"
        value[1]: Comma[14,15] value=","
        value[2]: Whitespace[15,16] value=" "
        value[3]: Delim[16,17] value="!"
        value[4]: Ident[17,26] value="important"
        value[5]: Whitespace[26,27] value=" "
        value[6]: SimpleBlock[27,29] value="("
```

## prints {"mode":"beautify"}: code

```
a {
  p: var(--name, !important ());
}

```

## prints {"mode":"minify"}: code

```
a{p:var(--name,!important ())}
```

## prints {"mode":"copy"}: code

```
a{p:var(--name, !important ())}
```
