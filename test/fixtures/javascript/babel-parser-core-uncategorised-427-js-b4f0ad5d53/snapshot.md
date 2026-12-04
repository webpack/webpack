## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,9] )[9,10] {[11,12] default[13,20] :[20,21] default[22,29] :[29,30] }[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: SwitchStatement[0,32]
    discriminant: Identifier[8,9] name="c"
    cases[0]: SwitchCase[13,21]
    cases[1]: SwitchCase[22,30]
```

## parses: errors

```
warning[22,29]:multiple-defaults-in-switch
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Multiple default clauses (1:22)
```
