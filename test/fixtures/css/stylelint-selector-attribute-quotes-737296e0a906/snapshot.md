## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] string[6,16|7,15] right-square-bracket[16,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[18,21]
    prelude[0]: SimpleBlock[0,17] value="["
      value[0]: Ident[1,5] value="href"
      value[1]: Delim[5,6] value="="
      value[2]: String[6,16] value="te\"s\"t" value[7,15]
    prelude[1]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
[href="te\"s\"t"] {}
```

## prints {"mode":"copy"}: code

```
[href="te\"s\"t"] { }
```
