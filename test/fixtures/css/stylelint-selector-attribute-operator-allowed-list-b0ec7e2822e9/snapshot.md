## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,6] whitespace[6,7] delim[7,8] delim[8,9] whitespace[9,10] string[10,18|11,17] right-square-bracket[18,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[20,23]
    prelude[0]: SimpleBlock[0,19] value="["
      value[0]: Ident[1,6] value="title"
      value[1]: Whitespace[6,7] value=" "
      value[2]: Delim[7,8] value="~"
      value[3]: Delim[8,9] value="="
      value[4]: Whitespace[9,10] value=" "
      value[5]: String[10,18] value="flower" value[11,17]
    prelude[1]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
[title ~= "flower"] {}
```

## prints {"mode":"copy"}: code

```
[title ~= "flower"] { }
```
