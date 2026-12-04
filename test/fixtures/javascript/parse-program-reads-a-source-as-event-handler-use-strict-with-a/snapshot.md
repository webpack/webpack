## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] with[14,18] ([19,20] name[20,21] )[21,22] {[23,24] }[24,25] end=25
```

## parses: tree

```
undefined
```

## parses: errors

```
error[14,18]:strict-with
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'with' in strict mode (1:14)
```

## parses {"entry":"parseProgram","options":{"sourceType":"event-handler"}}: tree

```
undefined
```

## parses {"entry":"parseProgram","options":{"sourceType":"event-handler"}}: errors

```
error[14,18]:strict-with
```
