## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,8|6,7] ident[8,9] whitespace[9,10] comment[10,15|12,13|10,12]/* whitespace[15,16] right-parenthesis[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="--x" name[2,5] value[6,17]
      value: Function[6,17] name="f" name[6,7]
        value[0]: Ident[8,9] value="a"
        value[1]: Whitespace[9,10] value=" "
        value[2]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  --x: f(a /*x*/ );
}
```

## prints {"mode":"minify"}: code

```
a{--x:f(a)}
```

## prints {"mode":"copy"}: code

```
a{--x:f(a /*x*/ )
```
