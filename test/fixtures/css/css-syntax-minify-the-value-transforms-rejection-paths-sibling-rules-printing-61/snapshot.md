## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] hash[8,12|9,12]# right-curly-bracket[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] function[21,25|21,24] ident[25,28] right-parenthesis[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules[0]: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="color" name[2,7] value[8,12]
      value: Hash[8,12] value="fff" id name[9,12]
  rules[1]: QualifiedRule[13,30] block[14,30]
    prelude: Ident[13,14] value="a"
    declarations: Declaration[15,29] name="color" name[15,20] value[21,29]
      value: Function[21,29] name="var" name[21,24]
        value: Ident[25,28] value="--x"
```

## prints {"mode":"beautify"}: code

```
a {
  color: #fff;
}
a {
  color: var(--x);
}

```

## prints {"mode":"minify"}: code

```
a{color:#fff}a{color:var(--x)}
```

## prints {"mode":"copy"}: code

```
a{color:#fff}a{color:var(--x)}
```
