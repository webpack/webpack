## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,6] colon[6,7] function[7,9|7,8] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[2,9]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,9] name="--x" name[3,6] value[7,9]
      value: Function[7,9] name="f" name[7,8]
```

## prints {"mode":"beautify"}: code

```
.a {
  --x: f();
}

```

## prints {"mode":"minify"}: code

```
.a{--x:f(
```

## prints {"mode":"copy"}: code

```
.a{--x:f(
```
