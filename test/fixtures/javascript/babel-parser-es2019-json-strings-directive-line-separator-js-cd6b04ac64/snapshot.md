## tokenizes: tokens

```
string[0,14|1,13]="before after" ;[14,15] comment[16,98|18,98|16,18]// end=99
```

## parses: tree

```
Program[0,99] sourceType="module"
  body: ExpressionStatement[0,15] directive="before after"
    expression: Literal[0,14] value="before after" raw="\"before after\""
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
"before\u2028after";
```
