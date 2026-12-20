## tokenizes: tokens

```
whitespace[0,7] at-keyword[7,10|8,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] whitespace[18,25] at-keyword[25,30|26,30] whitespace[30,31] left-curly-bracket[31,32] whitespace[32,39] right-curly-bracket[39,40] whitespace[40,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules[0]: AtRule[7,18] name="if" name[8,10] block[16,18]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="true"
    prelude[2]: Whitespace[15,16] value=" "
  rules[1]: AtRule[25,40] name="else" name[26,30] block[31,40]
    prelude: Whitespace[30,31] value=" "
```

## prints {"mode":"beautify"}: code

```
@if true {
}
@else {
}

```

## prints {"mode":"minify"}: code

```
@if true{}@else{}
```

## prints {"mode":"copy"}: code

```

      @if true {}
      @else {
      }
    
```
