## tokenizes: tokens

```
function[0,2|0,1] right-parenthesis[2,3] left-curly-bracket[3,4] ident[4,9] colon[9,10] ident[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[3,11]
    prelude: Function[0,3] name="B" name[0,1]
    declarations: Declaration[4,11] name="order" name[4,9] value[10,11]
      value: Ident[10,11] value="L"
```

## prints {"mode":"beautify"}: code

```
b() {
  order: l;
}

```

## prints {"mode":"minify"}: code

```
b(){order:l}
```

## prints {"mode":"copy"}: code

```
B(){order:L
```
