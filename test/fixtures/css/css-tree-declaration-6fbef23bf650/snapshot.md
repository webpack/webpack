## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] comment[8,15|10,13|8,10]/* right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="--var" name[2,7]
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
a{--var:/* 1 */}
```
