## tokenizes: tokens

```
delim[0,1] comma[1,2] whitespace[2,4] delim[4,5] whitespace[5,6] delim[6,7] whitespace[7,8] delim[8,9] whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[10,12]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Whitespace[2,4] value=" \n"
    prelude[3]: Delim[4,5] value="*"
    prelude[4]: Whitespace[5,6] value=" "
    prelude[5]: Delim[6,7] value="*"
    prelude[6]: Whitespace[7,8] value=" "
    prelude[7]: Delim[8,9] value="*"
    prelude[8]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
*,
* * * {
}

```

## prints {"mode":"copy"}: code

```
*, 
* * * {}
```
