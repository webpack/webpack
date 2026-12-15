## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] ident[8,11] comma[11,12] hash[12,21|13,21]# right-parenthesis[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="x" name[2,3] value[4,22]
      value: Function[4,22] name="var" name[4,7]
        value[0]: Ident[8,11] value="--a"
        value[1]: Comma[11,12] value=","
        value[2]: Hash[12,21] value="ffffffff" id name[13,21]
```

## prints {"mode":"beautify"}: code

```
a {
  x: var(--a, #ffffffff);
}

```

## prints {"mode":"minify"}: code

```
a{x:var(--a,#fff)}
```

## prints {"mode":"copy"}: code

```
a{x:var(--a,#ffffffff)}
```
