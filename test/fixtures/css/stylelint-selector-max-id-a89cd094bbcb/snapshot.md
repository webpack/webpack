## tokenizes: tokens

```
colon[0,1] function[1,7|1,6] hash[7,11|8,11]# right-parenthesis[11,12] whitespace[12,13] hash[13,17|14,17]# whitespace[17,18] hash[18,22|19,22]# whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[23,25]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,12] name="--foo" name[1,6]
      value: Hash[7,11] value="foo" id name[8,11]
    prelude[2]: Whitespace[12,13] value=" "
    prelude[3]: Hash[13,17] value="bar" id name[14,17]
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: Hash[18,22] value="baz" id name[19,22]
    prelude[6]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
:--foo(#foo) #bar #baz {
}

```

## prints {"mode":"copy"}: code

```
:--foo(#foo) #bar #baz {}
```
