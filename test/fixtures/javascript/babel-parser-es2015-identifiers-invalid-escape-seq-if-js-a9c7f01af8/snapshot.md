## tokenizes: tokens

```
if[0,12]="if" error[0,12]:invalid-escaped-reserved-word end=0
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: IfStatement[0,22]
    test: Literal[14,18] value=true raw="true"
    consequent: BlockStatement[20,22]
```

## parses: errors

```
warning[0,12]:invalid-escaped-reserved-word
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Escape sequence in keyword if (1:0)
```
