## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] hash[6,9|7,9]# right-parenthesis[9,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[11,13]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,10] name="has" name[2,5]
      value: Hash[6,9] value="id" id name[7,9]
    prelude[3]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
a:has(#id) {
}

```

## prints {"mode":"copy"}: code

```
a:has(#id) {}
```
