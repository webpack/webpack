## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,19] colon[19,20] function[20,24|20,23] ident[24,27] right-parenthesis[27,28] function[28,32|28,31] ident[32,35] right-parenthesis[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,36] name="background-repeat" name[2,19] value[20,36]
      value[0]: Function[20,28] name="var" name[20,23]
        value: Ident[24,27] value="--x"
      value[1]: Function[28,36] name="var" name[28,31]
        value: Ident[32,35] value="--x"
```

## prints {"mode":"beautify"}: code

```
a {
  background-repeat: var(--x) var(--x);
}

```

## prints {"mode":"minify"}: code

```
a{background-repeat:var(--x)var(--x)}
```

## prints {"mode":"copy"}: code

```
a{background-repeat:var(--x)var(--x)}
```
