## tokenizes: tokens

```
var[0,8]="var" error[0,8]:invalid-escaped-reserved-word end=0
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[9,14]
      id: Identifier[9,10] name="a"
      init: Literal[13,14] value=1 raw="1"
```

## parses: errors

```
warning[0,8]:invalid-escaped-reserved-word
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Escape sequence in keyword var (1:0)
```
