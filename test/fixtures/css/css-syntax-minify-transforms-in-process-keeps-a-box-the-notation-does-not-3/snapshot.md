## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] function[9,13|9,12] ident[13,16] right-parenthesis[16,17] whitespace[17,18] function[18,22|18,21] ident[22,25] right-parenthesis[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="margin" name[2,8] value[9,26]
      value[0]: Function[9,17] name="var" name[9,12]
        value: Ident[13,16] value="--g"
      value[1]: Whitespace[17,18] value=" "
      value[2]: Function[18,26] name="var" name[18,21]
        value: Ident[22,25] value="--g"
```

## prints {"mode":"beautify"}: code

```
a {
  margin: var(--g) var(--g);
}

```

## prints {"mode":"minify"}: code

```
a{margin:var(--g)var(--g)}
```

## prints {"mode":"copy"}: code

```
a{margin:var(--g) var(--g)}
```
