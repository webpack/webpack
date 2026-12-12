## tokenizes: tokens

```
string[0,14|1,13]="Hello\nworld" end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14] directive="Hello\\nworld"
    expression: Literal[0,14] value="Hello\nworld" raw="\"Hello\\nworld\""
```

## prints {"mode":"beautify"}: code

```
"Hello\nworld";
```

## prints {"mode":"copy"}: code

```
"Hello\nworld"
```
