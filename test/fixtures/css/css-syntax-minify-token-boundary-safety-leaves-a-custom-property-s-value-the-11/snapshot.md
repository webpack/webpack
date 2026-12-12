## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,8|6,7] whitespace[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[1,9]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,9] name="--x" name[2,5] value[6,9]
      value: Function[6,9] name="f" name[6,7]
        value: Whitespace[8,9] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  --x: f( );
}
```

## prints {"mode":"minify"}: code

```
a{--x:f(
```

## prints {"mode":"copy"}: code

```
a{--x:f( 
```
