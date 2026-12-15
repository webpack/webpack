## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] hash[6,10|7,10]# right-parenthesis[10,11] whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[12,14]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,11] name="has" name[2,5]
      value: Hash[6,10] value="foo" id name[7,10]
    prelude[3]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
a:has(#foo) {
}

```

## prints {"mode":"copy"}: code

```
a:has(#foo) {}
```
