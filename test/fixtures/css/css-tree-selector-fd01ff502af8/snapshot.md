## tokenizes: tokens

```
colon[0,1] function[1,6|1,5] function[6,10|6,9] ident[10,16] right-parenthesis[16,17] right-parenthesis[17,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] left-curly-bracket[21,22] ident[22,27] colon[27,28] ident[28,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules[0]: QualifiedRule[0,21] block[19,21]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,18] name="lang" name[1,5]
      value: Function[6,17] name="var" name[6,9]
        value: Ident[10,16] value="--test"
    prelude[2]: Whitespace[18,19] value=" "
  rules[1]: QualifiedRule[21,32] block[21,32]
    declarations: Declaration[22,31] name="color" name[22,27] value[28,31]
      value: Ident[28,31] value="red"
```

## prints {"mode":"beautify"}: code

```
:lang(var(--test)) {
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
:lang(var(--test)) {}{color:red}
```
