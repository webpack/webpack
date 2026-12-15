## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,27] semicolon[27,28] ident[28,49] colon[49,50] function[50,54|50,53] number[54,55]integer right-parenthesis[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[1,57]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,27] name="text-decoration" name[2,17] value[18,27]
      value: Ident[18,27] value="underline"
    declarations[1]: Declaration[28,56] name="text-decoration-color" name[28,49] value[50,56]
      value: Function[50,56] name="foo" name[50,53]
        value: Number[54,55] value=1 integer value[54,55]
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration: underline;
  text-decoration-color: foo(1);
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:underline;text-decoration-color:foo(1)}
```

## prints {"mode":"copy"}: code

```
a{text-decoration:underline;text-decoration-color:foo(1)}
```
