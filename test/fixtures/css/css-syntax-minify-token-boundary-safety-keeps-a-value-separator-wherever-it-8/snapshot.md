## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] function[9,13|9,12] ident[13,16] right-parenthesis[16,17] whitespace[17,18] dimension[18,22|18,20|20,22]number right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="margin" name[2,8] value[9,22]
      value[0]: Function[9,17] name="var" name[9,12]
        value: Ident[13,16] value="--y"
      value[1]: Whitespace[17,18] value=" "
      value[2]: Dimension[18,22] name="em" value=0.5 name[20,22] value[18,20]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: var(--y) .5em;
}

```

## prints {"mode":"minify"}: code

```
a{margin:var(--y).5em}
```

## prints {"mode":"copy"}: code

```
a{margin:var(--y) .5em}
```
