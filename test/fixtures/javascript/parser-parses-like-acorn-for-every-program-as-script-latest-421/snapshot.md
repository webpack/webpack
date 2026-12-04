## tokenizes: tokens

```
class[0,10]="class" error[0,10]:invalid-escaped-reserved-word end=0
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ClassDeclaration[0,15]
    id: Identifier[11,12] name="A"
    body: ClassBody[13,15]
```

## parses: errors

```
warning[0,10]:invalid-escaped-reserved-word
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Escape sequence in keyword class (1:0)
```
