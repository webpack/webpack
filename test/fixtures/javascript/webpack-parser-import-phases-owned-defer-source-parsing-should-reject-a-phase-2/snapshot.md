## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] new[10,13] import[14,20] .[20,21] name[21,26] ([26,27] string[27,30|28,29]="x" )[30,31] ;[31,32] end=32
```

## parses: tree

```
undefined
```

## parses: errors

```
error[14,20]:import-call-not-new-expression
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: import call cannot be the target of `new` (1:14)
```

## parses {"options":{"sourceType":"module","importPhases":true}}: estree

```
throws: import call cannot be the target of `new` (1:14)
```
