## tokenizes: tokens

```
string[0,6|1,5]="asdf" end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,6] directive="asdf"
    expression: Literal[0,6] value="asdf" raw="'asdf'"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
"asdf";
```
