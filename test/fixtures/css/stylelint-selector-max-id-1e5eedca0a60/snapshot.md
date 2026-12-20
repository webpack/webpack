## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] hash[5,9|6,9]# right-parenthesis[9,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[11,13]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,10] name="not" name[1,4]
      value: Hash[5,9] value="foo" id name[6,9]
    prelude[2]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
:not(#foo) {
}

```

## prints {"mode":"copy"}: code

```
:not(#foo) {}
```
