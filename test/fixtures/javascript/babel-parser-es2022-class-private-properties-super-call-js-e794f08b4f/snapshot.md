## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] name[22,33] ([33,34] )[34,35] {[36,37] class[42,47] name[48,49] extends[50,57] name[58,59] {[60,61] privateId[68,72|69,72]="foo" =[73,74] super[75,80] ([80,81] )[81,82] ;[82,83] }[88,89] }[92,93] }[94,95] end=95
```

## parses: tree

```
undefined
```

## parses: errors

```
error[75,80]:super-not-allowed
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: super() call outside constructor of a subclass (4:13)
```
