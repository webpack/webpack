## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,9] )[9,10] {[11,12] case[13,17] regexp[18,22|19,21]=/re/ :[22,23] }[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: SwitchStatement[0,25]
    discriminant: Identifier[8,9] name="a"
    cases: SwitchCase[13,23]
      test: Literal[18,22] raw="/re/"
```

## prints {"mode":"beautify"}: code

```
switch (a) {
  case /re/:
}
```

## prints {"mode":"minify"}: code

```
switch(a){case/re/:}
```

## prints {"mode":"copy"}: code

```
switch (a) { case /re/: }
```
