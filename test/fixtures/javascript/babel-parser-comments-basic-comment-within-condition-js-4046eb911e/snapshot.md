## tokenizes: tokens

```
comment[0,9|2,7|0,2]/* if[10,12] ([13,14] comment[14,23|16,21|14,16]/* name[25,26] )[26,27] {[28,29] }[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: IfStatement[10,30]
    test: Identifier[25,26] name="a"
    consequent: BlockStatement[28,30]
```

## prints {"mode":"beautify"}: code

```
if (a) {}
```

## prints {"mode":"minify"}: code

```
if(a){}
```

## prints {"mode":"copy"}: code

```
/* foo */
if (/* bar */  a) {}

```
