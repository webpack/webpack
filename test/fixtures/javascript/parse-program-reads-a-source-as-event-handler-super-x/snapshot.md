## tokenizes: tokens

```
super[0,5] .[5,6] name[6,7] end=7
```

## parses: tree

```
undefined
```

## parses: errors

```
error[0,5]:unexpected-super
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'super' keyword outside a method (1:0)
```

## parses {"entry":"parseProgram","options":{"sourceType":"event-handler"}}: tree

```
undefined
```

## parses {"entry":"parseProgram","options":{"sourceType":"event-handler"}}: errors

```
error[0,5]:unexpected-super
```
