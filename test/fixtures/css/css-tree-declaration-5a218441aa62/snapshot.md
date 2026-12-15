## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] whitespace[8,9] comment[9,16|11,14|9,11]/* whitespace[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="--var" name[2,7]
```

## prints {"mode":"beautify"}: code

```
a {
  --var: /* 1 */ ;
}

```

## prints {"mode":"minify"}: code

```
a{--var:}
```

## prints {"mode":"copy"}: code

```
a{--var: /* 1 */ }
```
