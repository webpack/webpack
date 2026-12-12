## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,10|6,9] whitespace[10,11] number[11,12]integer whitespace[12,13] comma[13,14] whitespace[14,16] number[16,17]integer whitespace[17,18] right-parenthesis[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="--x" name[2,5] value[6,19]
      value: Function[6,19] name="foo" name[6,9]
        value[0]: Whitespace[10,11] value=" "
        value[1]: Number[11,12] value=1 integer value[11,12]
        value[2]: Whitespace[12,13] value=" "
        value[3]: Comma[13,14] value=","
        value[4]: Whitespace[14,16] value="  "
        value[5]: Number[16,17] value=2 integer value[16,17]
        value[6]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  --x: foo( 1 ,  2 );
}
```

## prints {"mode":"minify"}: code

```
a{--x:foo(1,2)}
```

## prints {"mode":"copy"}: code

```
a{--x:foo( 1 ,  2 )}
```
