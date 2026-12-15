## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] function[14,18|14,17] ident[18,21] right-parenthesis[21,22] comma[22,23] string[23,32|24,31] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="font-family" name[2,13] value[14,32]
      value[0]: Function[14,22] name="var" name[14,17]
        value: Ident[18,21] value="--x"
      value[1]: Comma[22,23] value=","
      value[2]: String[23,32] value="Foo Bar" value[24,31]
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: var(--x), "Foo Bar";
}

```

## prints {"mode":"minify"}: code

```
a{font-family:var(--x),"Foo Bar"}
```

## prints {"mode":"copy"}: code

```
a{font-family:var(--x),"Foo Bar"}
```
