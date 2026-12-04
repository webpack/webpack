## tokenizes: tokens

```
if[0,7]="if" error[0,7]:invalid-escaped-reserved-word end=0
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: IfStatement[0,14]
    test: Identifier[9,10] name="a"
    consequent: BlockStatement[12,14]
```

## parses: errors

```
warning[0,7]:invalid-escaped-reserved-word
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Escape sequence in keyword if (1:0)
```
