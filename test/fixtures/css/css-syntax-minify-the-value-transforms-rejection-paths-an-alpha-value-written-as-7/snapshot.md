## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] function[10,14|10,13] ident[14,17] right-parenthesis[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="opacity" name[2,9] value[10,18]
      value: Function[10,18] name="var" name[10,13]
        value: Ident[14,17] value="--x"
```

## prints {"mode":"beautify"}: code

```
a {
  opacity: var(--x);
}

```

## prints {"mode":"minify"}: code

```
a{opacity:var(--x)}
```

## prints {"mode":"copy"}: code

```
a{opacity:var(--x)}
```
