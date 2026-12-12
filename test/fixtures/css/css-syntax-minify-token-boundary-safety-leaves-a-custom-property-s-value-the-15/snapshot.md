## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,8|6,7] function[8,10|8,9] right-parenthesis[10,11] whitespace[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="--x" name[2,5] value[6,12]
      value: Function[6,12] name="f" name[6,7]
        value[0]: Function[8,11] name="g" name[8,9]
        value[1]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  --x: f(g() );
}
```

## prints {"mode":"minify"}: code

```
a{--x:f(g()
```

## prints {"mode":"copy"}: code

```
a{--x:f(g() 
```
