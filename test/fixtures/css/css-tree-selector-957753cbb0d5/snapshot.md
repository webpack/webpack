## tokenizes: tokens

```
colon[0,1] function[1,11|1,10] function[11,15|11,14] ident[15,21] right-parenthesis[21,22] right-parenthesis[22,23] whitespace[23,24] left-curly-bracket[24,25] right-curly-bracket[25,26] left-curly-bracket[26,27] ident[27,32] colon[32,33] ident[33,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules[0]: QualifiedRule[0,26] block[24,26]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,23] name="nth-child" name[1,10]
      value: Function[11,22] name="var" name[11,14]
        value: Ident[15,21] value="--test"
    prelude[2]: Whitespace[23,24] value=" "
  rules[1]: QualifiedRule[26,37] block[26,37]
    declarations: Declaration[27,36] name="color" name[27,32] value[33,36]
      value: Ident[33,36] value="red"
```

## prints {"mode":"beautify"}: code

```
:nth-child(var(--test)) {
}
 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
{color:red}
```

## prints {"mode":"copy"}: code

```
:nth-child(var(--test)) {}{color:red}
```
