## tokenizes: tokens

```
delim[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] whitespace[5,6] delim[6,7] whitespace[7,8] delim[8,9] whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] whitespace[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[2,14]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,12] block[10,12]
      prelude[0]: Delim[4,5] value="*"
      prelude[1]: Whitespace[5,6] value=" "
      prelude[2]: Delim[6,7] value=">"
      prelude[3]: Whitespace[7,8] value=" "
      prelude[4]: Delim[8,9] value="&"
      prelude[5]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
* {
  * > & {
  }
}

```

## prints {"mode":"copy"}: code

```
* { * > & {} }
```
