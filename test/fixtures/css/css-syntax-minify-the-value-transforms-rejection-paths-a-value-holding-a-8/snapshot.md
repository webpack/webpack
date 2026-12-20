## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] function[10,14|10,13] ident[14,17] right-parenthesis[17,18] ident[18,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="display" name[2,9] value[10,22]
      value[0]: Function[10,18] name="var" name[10,13]
        value: Ident[14,17] value="--x"
      value[1]: Ident[18,22] value="flow"
```

## prints {"mode":"beautify"}: code

```
a {
  display: var(--x)flow;
}

```

## prints {"mode":"minify"}: code

```
a{display:var(--x)flow}
```

## prints {"mode":"copy"}: code

```
a{display:var(--x)flow}
```
