## tokenizes: tokens

```
left-square-bracket[0,1] whitespace[1,2] ident[2,10] whitespace[10,11] delim[11,12] delim[12,13] whitespace[13,14] string[14,19|15,18] whitespace[19,20] right-square-bracket[20,21] whitespace[21,22] left-curly-bracket[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[22,25]
    prelude[0]: SimpleBlock[0,21] value="["
      value[0]: Whitespace[1,2] value=" "
      value[1]: Ident[2,10] value="data-foo"
      value[2]: Whitespace[10,11] value=" "
      value[3]: Delim[11,12] value="*"
      value[4]: Delim[12,13] value="="
      value[5]: Whitespace[13,14] value=" "
      value[6]: String[14,19] value="bar" value[15,18]
      value[7]: Whitespace[19,20] value=" "
    prelude[1]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
[data-foo *= "bar"] {}
```

## prints {"mode":"copy"}: code

```
[ data-foo *= "bar" ] { }
```
