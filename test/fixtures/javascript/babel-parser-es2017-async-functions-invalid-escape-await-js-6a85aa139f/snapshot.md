## tokenizes: tokens

```
([0,1] name[1,6] function[7,15] ([15,16] )[16,17] {[18,19] name[20,30]="await" name[31,32] }[33,34] )[34,35] end=36
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[20,30]:await-binding-identifier warning[20,30]:unexpected-reserved-word error[31,32]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use 'await' as identifier inside an async function (1:20)
```
