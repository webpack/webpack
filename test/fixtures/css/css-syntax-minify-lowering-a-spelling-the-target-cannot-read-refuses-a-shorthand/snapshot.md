## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] function[14,18|14,17] ident[18,21] right-parenthesis[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="place-items" name[2,13] value[14,22]
      value: Function[14,22] name="var" name[14,17]
        value: Ident[18,21] value="--x"
```

## prints {"mode":"beautify"}: code

```
a {
  place-items: var(--x);
}

```

## prints {"mode":"minify"}: code

```
a{place-items:var(--x)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 45"]}}: code

```
a{place-items:var(--x)}
```

## prints {"mode":"copy"}: code

```
a{place-items:var(--x)}
```
