## tokenizes: tokens

```
string[0,14|1,13]="Helloworld" end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14] directive="Hello\\\nworld"
    expression: Literal[0,14] value="Helloworld" raw="\"Hello\\\nworld\""
```

## prints {"mode":"beautify"}: code

```
"Hello\
world";
```

## prints {"mode":"copy"}: code

```
"Hello\
world"
```
