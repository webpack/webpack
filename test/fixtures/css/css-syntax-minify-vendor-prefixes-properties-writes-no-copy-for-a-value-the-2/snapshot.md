## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] function[18,22|18,21] ident[22,25] right-parenthesis[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="justify-content" name[2,17] value[18,26]
      value: Function[18,26] name="var" name[18,21]
        value: Ident[22,25] value="--x"
```

## prints {"mode":"beautify"}: code

```
a {
  justify-content: var(--x);
}

```

## prints {"mode":"minify"}: code

```
a{justify-content:var(--x)}
```

## prints {"mode":"minify","environment":{"browsers":["ie 10"]}}: code

```
a{justify-content:var(--x)}
```

## prints {"mode":"copy"}: code

```
a{justify-content:var(--x)}
```
