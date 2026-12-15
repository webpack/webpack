## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] dimension[16,19|16,17|17,19]integer right-curly-bracket[19,20] ident[20,21] left-curly-bracket[21,22] ident[22,32] semicolon[32,33] ident[33,36] colon[36,37] dimension[37,40|37,38|38,40]integer right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules[0]: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="A"
    declarations: Declaration[2,19] name="BORDER-RADIUS" name[2,15] value[16,19]
      value: Dimension[16,19] name="PX" value=1 integer name[17,19] value[16,17]
  rules[1]: QualifiedRule[20,41] block[21,41]
    prelude: Ident[20,21] value="A"
    declarations: Declaration[33,40] name="IUS" name[33,36] value[37,40]
      value: Dimension[37,40] name="PX" value=1 integer name[38,40] value[37,38]
```

## parses: errors

```
warning[32,33]:missing-qualified-rule-block
```

## prints {"mode":"beautify"}: code

```
A {
  border-radius: 1px;
}
A {
  BORDER-RAD;
  ius: 1px;
}

```

## prints {"mode":"minify"}: code

```
A{border-radius:1px;BORDER-RAD;ius:1px}
```

## prints {"mode":"copy"}: code

```
A{BORDER-RADIUS:1PX}A{BORDER-RAD;IUS:1PX}
```
