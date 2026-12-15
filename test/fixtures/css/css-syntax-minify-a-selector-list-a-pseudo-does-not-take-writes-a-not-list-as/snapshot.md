## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] colon[6,7] ident[7,18] comma[18,19] delim[19,20] ident[20,24] right-parenthesis[24,25] left-curly-bracket[25,26] ident[26,36] colon[36,37] dimension[37,40|37,38|38,40]integer right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[25,41]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,25] name="not" name[2,5]
      value[0]: Colon[6,7] value=":"
      value[1]: Ident[7,18] value="first-child"
      value[2]: Comma[18,19] value=","
      value[3]: Delim[19,20] value="."
      value[4]: Ident[20,24] value="lead"
    declarations: Declaration[26,40] name="margin-top" name[26,36] value[37,40]
      value: Dimension[37,40] name="em" value=1 integer name[38,40] value[37,38]
```

## prints {"mode":"beautify"}: code

```
p:not(:first-child, .lead) {
  margin-top: 1em;
}

```

## prints {"mode":"minify"}: code

```
p:not(:first-child,.lead){margin-top:1em}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 80"]}}: code

```
p:not(:is(:first-child,.lead)){margin-top:1em}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 77"]}}: code

```
p:not(:first-child,.lead){margin-top:1em}
```

## prints {"mode":"minify","environment":{"browsers":["firefox 84"]}}: code

```
p:not(:first-child,.lead){margin-top:1em}
```

## prints {"mode":"copy"}: code

```
p:not(:first-child,.lead){margin-top:1em}
```
