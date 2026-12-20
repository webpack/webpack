## tokenizes: tokens

```
function[0,2|0,1] right-parenthesis[2,3] left-parenthesis[3,4] right-parenthesis[4,5] left-parenthesis[5,6] left-curly-bracket[6,7] ident[7,12] colon[12,13] ident[13,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
```

## parses: errors

```
error[17,17]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
a()()({color:red}
```
