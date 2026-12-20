## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] whitespace[8,9] comment[9,16|11,14|9,11]/* right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="--var" name[2,7]
```

## prints {"mode":"beautify"}: code

```
a {
  --var: /* 1 */;
}

```

## prints {"mode":"minify"}: code

```
a{--var:}
```

## prints {"mode":"copy"}: code

```
a{--var: /* 1 */}
```
