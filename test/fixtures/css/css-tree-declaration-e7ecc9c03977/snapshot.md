## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] comment[8,15|10,13|8,10]/* whitespace[15,16] comment[16,23|18,21|16,18]/* right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="--var" name[2,7]
```

## prints {"mode":"beautify"}: code

```
a {
  --var: /* 1 */ /* 2 */;
}

```

## prints {"mode":"minify"}: code

```
a{--var:}
```

## prints {"mode":"copy"}: code

```
a{--var:/* 1 */ /* 2 */}
```
