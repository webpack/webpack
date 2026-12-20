## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] colon[6,7] function[7,10|7,9] hash[10,14|11,14]# right-parenthesis[14,15] right-parenthesis[15,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[17,19]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,16] name="not" name[2,5]
      value[0]: Colon[6,7] value=":"
      value[1]: Function[7,15] name="is" name[7,9]
        value: Hash[10,14] value="foo" id name[11,14]
    prelude[3]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
a:not(:is(#foo)) {
}

```

## prints {"mode":"copy"}: code

```
a:not(:is(#foo)) {}
```
