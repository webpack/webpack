## tokenizes: tokens

```
function[0,10|0,9] ident[10,11] right-parenthesis[11,12] left-curly-bracket[12,13] delim[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[12,14]
    prelude: Function[0,12] name="color-mix" name[0,9]
      value: Ident[10,11] value="C"
```

## parses: errors

```
error[14,14]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
color-mix(C) {
  @;
}

```

## prints {"mode":"minify"}: code

```
color-mix(C){@}
```

## prints {"mode":"copy"}: code

```
color-mix(C){@
```
