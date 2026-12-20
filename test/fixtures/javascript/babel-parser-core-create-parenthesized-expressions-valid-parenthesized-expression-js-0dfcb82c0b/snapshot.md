## tokenizes: tokens

```
([0,1] string[1,8|2,7]="hello" )[8,9] ;[9,10] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: Literal[1,8] value="hello" raw="\"hello\""
```

## prints {"mode":"beautify"}: code

```
;"hello";
```

## prints {"mode":"copy"}: code

```
("hello");

```
