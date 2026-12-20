## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,16|12,15] ident[16,19] right-parenthesis[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="transform" name[2,11] value[12,20]
      value: Function[12,20] name="var" name[12,15]
        value: Ident[16,19] value="--t"
```

## prints {"mode":"beautify"}: code

```
a {
  transform: var(--t);
}

```

## prints {"mode":"minify"}: code

```
a{transform:var(--t)}
```

## prints {"mode":"copy"}: code

```
a{transform:var(--t)}
```
