## tokenizes: tokens

```
switch[0,6] ([6,7] name[7,8] )[8,9] {[9,10] case[10,14] num[15,16] :[16,17] }[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: SwitchStatement[0,18]
    discriminant: Identifier[7,8] name="a"
    cases: SwitchCase[10,17]
      test: Literal[15,16] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
switch (a) {
  case 1:
}
```

## prints {"mode":"minify"}: code

```
switch(a){case 1:}
```

## prints {"mode":"copy"}: code

```
switch(a){case 1:}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["SwitchStatement"],"exit":false,"at":[{"type":"SwitchStatement","do":"insert","args":[{"Field":"cases"},"default: b()"]}]}}: code

```
switch(a){case 1:default:b()}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["SwitchStatement"],"exit":false,"at":[{"type":"SwitchStatement","do":"insert","args":[{"Field":"cases"},"default: b()"]}]}}: visits

```
SwitchStatement[0,18] !insert
```
