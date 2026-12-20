## tokenizes: tokens

```
switch[0,6] ([7,8] regexp[8,11|9,10]=/a/ )[11,12] {[13,14] case[15,19] regexp[20,23|21,22]=/b/ :[23,24] }[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: SwitchStatement[0,26]
    discriminant: Literal[8,11] raw="/a/"
    cases: SwitchCase[15,24]
      test: Literal[20,23] raw="/b/"
```

## prints {"mode":"beautify"}: code

```
switch (/a/) {
  case /b/:
}
```

## prints {"mode":"minify"}: code

```
switch(/a/){case/b/:}
```

## prints {"mode":"copy"}: code

```
switch (/a/) { case /b/: }
```
