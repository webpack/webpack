## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] function[10,14|10,13] ident[14,17] right-parenthesis[17,18] function[18,22|18,21] ident[22,25] right-parenthesis[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="padding" name[2,9] value[10,26]
      value[0]: Function[10,18] name="var" name[10,13]
        value: Ident[14,17] value="--a"
      value[1]: Function[18,26] name="var" name[18,21]
        value: Ident[22,25] value="--b"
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
a{padding:var(--a)var(--b)}
```
