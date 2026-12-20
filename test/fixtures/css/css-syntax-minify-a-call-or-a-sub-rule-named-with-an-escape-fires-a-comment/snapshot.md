## tokenizes: tokens

```
comment[0,5|2,3|0,2]/* ident[5,6] left-curly-bracket[6,7] ident[7,8] colon[8,9] ident[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[5,11]
  rules: QualifiedRule[5,11] block[6,11]
    prelude: Ident[5,6] value="b"
    declarations: Declaration[7,10] name="c" name[7,8] value[9,10]
      value: Ident[9,10] value="d"
```

## prints {"mode":"beautify"}: code

```
/*a*/
b {
  c: d;
}

```

## prints {"mode":"minify"}: code

```
b{c:d}
```

## prints {"visit":true}: visits

```
Comment[0,5] /Comment QualifiedRule[5,11] Ident[5,6] /Ident Declaration(c)[7,10] Ident[9,10] /Ident /Declaration /QualifiedRule
```

## prints {"mode":"copy"}: code

```
/*a*/b{c:d}
```
