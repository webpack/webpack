## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] ident[8,11] comma[11,12] function[12,16|12,15] ident[16,19] comma[19,20] hash[20,27|21,27]# right-parenthesis[27,28] right-parenthesis[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="x" name[2,3] value[4,29]
      value: Function[4,29] name="var" name[4,7]
        value[0]: Ident[8,11] value="--a"
        value[1]: Comma[11,12] value=","
        value[2]: Function[12,28] name="var" name[12,15]
          value[0]: Ident[16,19] value="--b"
          value[1]: Comma[19,20] value=","
          value[2]: Hash[20,27] value="ffffff" id name[21,27]
```

## prints {"mode":"beautify"}: code

```
a {
  x: var(--a, var(--b, #ffffff));
}

```

## prints {"mode":"minify"}: code

```
a{x:var(--a,var(--b,#fff))}
```

## prints {"mode":"copy"}: code

```
a{x:var(--a,var(--b,#ffffff))}
```
