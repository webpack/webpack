## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] function[5,8|5,7] ident[8,9] right-parenthesis[9,10] semicolon[10,11] ident[11,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[2,21]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="f"
    declarations: Declaration[11,20] name="color" name[11,16] value[17,20]
      value: Ident[17,20] value="red"
```

## parses: errors

```
warning[10,11]:missing-qualified-rule-block
```

## prints {"mode":"beautify"}: code

```
.f {
  &:is(a);
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.f{&:is(a);color:red}
```

## prints {"mode":"copy"}: code

```
.f{&:is(a);color:red}
```
