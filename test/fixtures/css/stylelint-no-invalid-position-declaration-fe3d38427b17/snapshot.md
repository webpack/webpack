## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] function[7,13|7,12] right-parenthesis[13,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,18] ident[18,23] colon[23,24] whitespace[24,25] ident[25,28] semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: AtRule[0,31] name="mixin" name[1,6] block[15,31]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Function[7,14] name="--foo" name[7,12]
    prelude[2]: Whitespace[14,15] value=" "
    declarations: Declaration[18,28] name="color" name[18,23] value[25,28]
      value: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
@mixin --foo() {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
@mixin --foo(){color:red}
```

## prints {"mode":"copy"}: code

```
@mixin --foo() {
	color: red;
}
```
