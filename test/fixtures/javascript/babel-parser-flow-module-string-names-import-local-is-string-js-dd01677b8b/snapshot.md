## tokenizes: tokens

```
import[0,6] {[7,8] string[9,14|10,13]="foo" }[15,16] name[17,21] string[22,27|23,26]="baz" ;[27,28] end=29
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,14]:invalid-lhs-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Binding rvalue (1:9)
```
