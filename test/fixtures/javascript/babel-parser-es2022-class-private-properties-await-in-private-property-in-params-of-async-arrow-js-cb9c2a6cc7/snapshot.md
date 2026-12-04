## tokenizes: tokens

```
name[0,5] ([5,6] name[7,8] =[9,10] class[11,16] {[17,18] privateId[19,21|20,21]="x" =[22,23] name[24,29] }[30,31] )[31,32] =>[33,35] {[36,37] }[37,38] end=39
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[24,29]:await-not-in-async-context warning[24,29]:unexpected-reserved-word error[24,29]:await-binding-identifier
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:24)
```
