## tokenizes: tokens

```
function[0,13]="function" error[0,13]:invalid-escaped-reserved-word end=0
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: FunctionDeclaration[0,20]
    id: Identifier[14,15] name="f"
    body: BlockStatement[18,20]
```

## parses: errors

```
warning[0,13]:invalid-escaped-reserved-word
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Escape sequence in keyword function (1:0)
```
