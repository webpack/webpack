## tokenizes: tokens

```
string[0,14|1,13]="Hello\u0000World" end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14] directive="Hello\\0World"
    expression: Literal[0,14] value="Hello\u0000World" raw="\"Hello\\0World\""
```

## prints {"mode":"beautify"}: code

```
"Hello\0World";
```

## prints {"mode":"copy"}: code

```
"Hello\0World"
```
