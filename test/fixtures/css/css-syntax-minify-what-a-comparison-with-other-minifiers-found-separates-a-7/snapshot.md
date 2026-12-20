## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] function[10,14|10,13] ident[14,17] right-parenthesis[17,18] whitespace[18,19] function[19,23|19,22] ident[23,26] right-parenthesis[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="padding" name[2,9] value[10,27]
      value[0]: Function[10,18] name="var" name[10,13]
        value: Ident[14,17] value="--a"
      value[1]: Whitespace[18,19] value=" "
      value[2]: Function[19,27] name="var" name[19,22]
        value: Ident[23,26] value="--b"
```

## prints {"mode":"beautify"}: code

```
a {
  padding: var(--a) var(--b);
}

```

## prints {"mode":"minify"}: code

```
a{padding:var(--a)var(--b)}
```

## prints {"mode":"copy"}: code

```
a{padding:var(--a) var(--b)}
```
