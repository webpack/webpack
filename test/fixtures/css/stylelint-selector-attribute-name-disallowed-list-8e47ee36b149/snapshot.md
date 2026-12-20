## tokenizes: tokens

```
left-square-bracket[0,1] whitespace[1,2] ident[2,7] delim[7,8] delim[8,9] string[9,14|10,13] whitespace[14,15] right-square-bracket[15,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[17,20]
    prelude[0]: SimpleBlock[0,16] value="["
      value[0]: Whitespace[1,2] value=" "
      value[1]: Ident[2,7] value="class"
      value[2]: Delim[7,8] value="*"
      value[3]: Delim[8,9] value="="
      value[4]: String[9,14] value="foo" value[10,13]
      value[5]: Whitespace[14,15] value=" "
    prelude[1]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
[class*="foo"] {
}

```

## prints {"mode":"copy"}: code

```
[ class*="foo" ] { }
```
