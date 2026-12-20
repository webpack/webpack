## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] hash[9,13|10,13]# semicolon[13,14] ident[14,19] colon[19,20] function[20,24|20,23] ident[24,27] right-parenthesis[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,13] name="color" name[3,8] value[9,13]
      value: Hash[9,13] value="fff" id name[10,13]
    declarations[1]: Declaration[14,28] name="color" name[14,19] value[20,28]
      value: Function[20,28] name="var" name[20,23]
        value: Ident[24,27] value="--c"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: #fff;
  color: var(--c);
}

```

## prints {"mode":"minify"}: code

```
.a{color:#fff;color:var(--c)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{color:var(--c)}
```

## prints {"mode":"copy"}: code

```
.a{color:#fff;color:var(--c)}
```
