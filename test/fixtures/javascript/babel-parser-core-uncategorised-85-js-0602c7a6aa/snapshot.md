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

## prints {"mode":"beautify"}: code

```
"Hello";
```

## prints {"mode":"copy"}: code

```
"Hello"
```
