## tokenizes: tokens

```
whitespace[0,7] at-keyword[7,13|8,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] semicolon[16,17] whitespace[17,24] at-keyword[24,31|25,31] whitespace[31,32] string[32,39|33,38] semicolon[39,40] whitespace[40,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: AtRule[7,16] name="media" name[8,13] block[14,16]
    prelude: Whitespace[13,14] value=" "
```

## parses: errors

```
error[45,45]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
@media {
}

```

## prints {"mode":"copy"}: code

```

      @media {};
      @import 'x.css';
    
```
