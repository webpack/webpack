## tokenizes: tokens

```
switch[0,6] ([7,8] num[8,9] )[9,10] {[11,12] default[13,20] :[20,21] ;[21,22] }[23,24] switch[25,31] ([32,33] num[33,34] )[34,35] {[36,37] }[37,38] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body[0]: SwitchStatement[0,24]
    discriminant: Literal[8,9] value=1 raw="1"
    cases: SwitchCase[13,22]
      consequent: EmptyStatement[21,22]
  body[1]: SwitchStatement[25,38]
    discriminant: Literal[33,34] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
switch (1) {
  default:
    ;
}
switch (1) {}
```

## prints {"mode":"minify"}: code

```
switch(1){default:;}switch(1){}
```

## prints {"mode":"copy"}: code

```
switch (1) { default:; }
switch (1) {}

```
