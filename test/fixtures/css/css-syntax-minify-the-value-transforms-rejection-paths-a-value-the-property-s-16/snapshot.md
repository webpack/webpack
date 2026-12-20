## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,10|6,9] ident[10,13] right-parenthesis[13,14] function[14,18|14,17] ident[18,21] right-parenthesis[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="gap" name[2,5] value[6,22]
      value[0]: Function[6,14] name="var" name[6,9]
        value: Ident[10,13] value="--a"
      value[1]: Function[14,22] name="var" name[14,17]
        value: Ident[18,21] value="--a"
```

## prints {"mode":"beautify"}: code

```
a {
  gap: var(--a) var(--a);
}

```

## prints {"mode":"minify"}: code

```
a{gap:var(--a)var(--a)}
```

## prints {"mode":"copy"}: code

```
a{gap:var(--a)var(--a)}
```
