## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,9] )[9,10] {[11,12] case[13,17] function[18,26] ([27,28] )[28,29] {[30,31] }[31,32] :[32,33] }[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: SwitchStatement[0,35]
    discriminant: Identifier[8,9] name="a"
    cases: SwitchCase[13,33]
      test: FunctionExpression[18,32]
        body: BlockStatement[30,32]
```

## prints {"mode":"beautify"}: code

```
switch (a) {
  case function () {}:
}
```

## prints {"mode":"minify"}: code

```
switch(a){case function(){}:}
```

## prints {"mode":"copy"}: code

```
switch (a) { case function () {}: }
```
