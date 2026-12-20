## tokenizes: tokens

```
delim[0,1] colon[1,2] function[2,5|2,4] delim[5,6] right-parenthesis[6,7] whitespace[7,8] left-curly-bracket[8,9] whitespace[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[8,11]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,7] name="is" name[2,4]
      value: Delim[5,6] value="*"
    prelude[3]: Whitespace[7,8] value=" "
```

## prints {"mode":"beautify"}: code

```
*:is(*) {
}

```

## prints {"mode":"copy"}: code

```
*:is(*) { }
```
