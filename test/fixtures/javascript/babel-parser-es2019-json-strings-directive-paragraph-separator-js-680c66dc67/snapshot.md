## tokenizes: tokens

```
string[0,14|1,13]="before after" ;[14,15] comment[16,103|18,103|16,18]// end=104
```

## parses: tree

```
Program[0,104] sourceType="module"
  body: ExpressionStatement[0,15] directive="before after"
    expression: Literal[0,14] value="before after" raw="\"before after\""
```

## prints {"mode":"beautify"}: code

```
"before\u2029after";
```

## prints {"mode":"copy"}: code

```
"before after";
//     ^ That's a U+2029 PARAGRAPH SEPARATOR UTF-16 char (between 'before' and 'after')

```
