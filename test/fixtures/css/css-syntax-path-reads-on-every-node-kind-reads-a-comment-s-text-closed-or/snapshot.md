## tokenizes: tokens

```
comment[0,7|2,5|0,2]/* ident[7,8] left-curly-bracket[8,9] right-curly-bracket[9,10] error[14,14]:eof-in-comment comment[10,14|12,14|10,12]/* end=14
```

## parses: tree

```
Stylesheet[7,14]
  rules: QualifiedRule[7,10] block[8,10]
    prelude: Ident[7,8] value="a"
```

## parses: errors

```
error[14,14]:eof-in-comment
```

## prints {"mode":"beautify"}: code

```
/* a */
a {
} /* b*/

```

## prints {"visit":{"types":["QualifiedRule","Comment"],"fields":["value"],"exit":false}}: visits

```
Comment[0,7] value=" a "
QualifiedRule[7,10] value=""
Comment[10,14] value=" b"
```

## prints {"mode":"copy"}: code

```
/* a */a{}/* b
```
