## tokenizes: tokens

```
([0,1] string[1,15|2,14]="before after" )[15,16] ;[16,17] comment[18,101|20,101|18,20]// end=102
```

## parses: tree

```
Program[0,102] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: Literal[1,15] value="before after" raw="\"before after\""
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
"before\u2028after";
```
