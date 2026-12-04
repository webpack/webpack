## tokenizes: tokens

```
var[0,3] [[4,5] name[5,6] ][6,7] :[7,8] name[9,14] </>/<=/>=[14,15] name[15,21] </>/<=/>=[21,22] =[23,24] [[25,26] string[27,34|28,33]="hello" ][35,36] ;[36,37] end=37
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,8]:declaration-missing-initializer
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Complex binding patterns require an initialization value (1:7)
```
