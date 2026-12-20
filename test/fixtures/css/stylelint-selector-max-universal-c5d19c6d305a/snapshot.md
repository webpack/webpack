## tokenizes: tokens

```
delim[0,1] whitespace[1,2] delim[2,3] comma[3,4] whitespace[4,6] delim[6,7] whitespace[7,8] delim[8,9] whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[10,12]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Delim[2,3] value="*"
    prelude[3]: Comma[3,4] value=","
    prelude[4]: Whitespace[4,6] value=" \n"
    prelude[5]: Delim[6,7] value="*"
    prelude[6]: Whitespace[7,8] value=" "
    prelude[7]: Delim[8,9] value="*"
    prelude[8]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
* *,
* * {
}

```

## prints {"mode":"copy"}: code

```
* *, 
* * {}
```
