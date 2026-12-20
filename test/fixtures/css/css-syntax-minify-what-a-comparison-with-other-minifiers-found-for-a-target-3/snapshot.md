## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] hash[8,12|9,12]# semicolon[12,13] ident[13,18] colon[18,19] function[19,23|19,22] ident[23,26] right-parenthesis[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,12] name="color" name[2,7] value[8,12]
      value: Hash[8,12] value="fff" id name[9,12]
    declarations[1]: Declaration[13,27] name="color" name[13,18] value[19,27]
      value: Function[19,27] name="var" name[19,22]
        value: Ident[23,26] value="--b"
```

## prints {"mode":"beautify"}: code

```
a {
  color: #fff;
  color: var(--b);
}

```

## prints {"mode":"minify"}: code

```
a{color:#fff;color:var(--b)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{color:var(--b)}
```

## prints {"mode":"minify","environment":{"browsers":["ie 11"]}}: code

```
a{color:#fff;color:var(--b)}
```

## prints {"mode":"copy"}: code

```
a{color:#fff;color:var(--b)}
```
