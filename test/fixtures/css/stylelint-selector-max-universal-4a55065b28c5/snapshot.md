## tokenizes: tokens

```
delim[0,1] whitespace[1,2] delim[2,3] whitespace[3,4] delim[4,5] colon[5,6] function[6,10|6,9] delim[10,11] right-parenthesis[11,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[13,15]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Delim[2,3] value="*"
    prelude[3]: Whitespace[3,4] value=" "
    prelude[4]: Delim[4,5] value="*"
    prelude[5]: Colon[5,6] value=":"
    prelude[6]: Function[6,12] name="not" name[6,9]
      value: Delim[10,11] value="*"
    prelude[7]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
* * *:not(*) {
}

```

## prints {"mode":"copy"}: code

```
* * *:not(*) {}
```
