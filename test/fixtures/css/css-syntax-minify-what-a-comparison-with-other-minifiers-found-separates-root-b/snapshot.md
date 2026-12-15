## tokenizes: tokens

```
colon[0,1] ident[1,5] left-curly-bracket[5,6] ident[6,9] colon[9,10] function[10,14|10,13] ident[14,17] right-parenthesis[17,18] whitespace[18,19] function[19,23|19,22] ident[23,26] right-parenthesis[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[5,28]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    declarations: Declaration[6,27] name="--b" name[6,9] value[10,27]
      value[0]: Function[10,18] name="var" name[10,13]
        value: Ident[14,17] value="--w"
      value[1]: Whitespace[18,19] value=" "
      value[2]: Function[19,27] name="var" name[19,22]
        value: Ident[23,26] value="--s"
```

## prints {"mode":"beautify"}: code

```
:root {
  --b: var(--w) var(--s);
}

```

## prints {"mode":"minify"}: code

```
:root{--b:var(--w) var(--s)}
```

## prints {"mode":"copy"}: code

```
:root{--b:var(--w) var(--s)}
```
