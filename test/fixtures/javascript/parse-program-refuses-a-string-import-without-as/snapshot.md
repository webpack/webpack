## tokenizes: tokens

```
import[0,6] {[7,8] string[9,12|10,11]="a" }[13,14] name[15,19] string[20,23|21,22]="b" ;[23,24] end=25
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,12]:invalid-lhs-binding
```

## prints {"mode":"beautify"}: code

```
throws: Binding rvalue (1:9)
```
