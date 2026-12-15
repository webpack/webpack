## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] dimension[8,11|8,9|9,11]integer whitespace[11,12] dimension[12,15|12,13|13,15]integer right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="inset" name[2,7] value[8,15]
      value[0]: Dimension[8,11] name="px" value=1 integer name[9,11] value[8,9]
      value[1]: Whitespace[11,12] value=" "
      value[2]: Dimension[12,15] name="px" value=2 integer name[13,15] value[12,13]
```

## prints {"mode":"beautify"}: code

```
a {
  inset: 1px 2px;
}

```

## prints {"mode":"minify"}: code

```
a{inset:1px 2px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 80"]}}: code

```
a{top:1px;right:2px;bottom:1px;left:2px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 86"]}}: code

```
a{top:1px;right:2px;bottom:1px;left:2px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]},"transforms":{"lowerUnsupported":false}}: code

```
a{inset:1px 2px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 87"]}}: code

```
a{inset:1px 2px}
```

## prints {"mode":"copy"}: code

```
a{inset:1px 2px}
```
