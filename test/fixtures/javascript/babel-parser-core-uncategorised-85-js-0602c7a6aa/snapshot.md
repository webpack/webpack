## tokenizes: tokens

```
string[0,7|1,6]="Hello" end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7] directive="Hello"
    expression: Literal[0,7] value="Hello" raw="\"Hello\""
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
"Hello";
```
