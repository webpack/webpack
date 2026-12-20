## tokenizes: tokens

```
delim[0,1] whitespace[1,2] delim[2,3] colon[3,4] function[4,8|4,7] delim[8,9] right-parenthesis[9,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[11,13]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Delim[2,3] value="*"
    prelude[3]: Colon[3,4] value=":"
    prelude[4]: Function[4,10] name="not" name[4,7]
      value: Delim[8,9] value="*"
    prelude[5]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
* *:not(*) {
}

```

## prints {"mode":"copy"}: code

```
* *:not(*) {}
```
