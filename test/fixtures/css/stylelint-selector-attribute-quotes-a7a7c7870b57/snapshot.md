## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,6] whitespace[6,7] delim[7,8] delim[8,9] whitespace[9,10] string[10,15|11,14] right-square-bracket[15,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[17,20]
    prelude[0]: SimpleBlock[0,16] value="["
      value[0]: Ident[1,6] value="class"
      value[1]: Whitespace[6,7] value=" "
      value[2]: Delim[7,8] value="|"
      value[3]: Delim[8,9] value="="
      value[4]: Whitespace[9,10] value=" "
      value[5]: String[10,15] value="top" value[11,14]
    prelude[1]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
[class |= "top"] {}
```

## prints {"mode":"copy"}: code

```
[class |= "top"] { }
```
