## tokenizes: tokens

```
name[0,23]="abcdefghijklmnopaq" =[24,25] num[26,27] ;[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ExpressionStatement[0,28]
    expression: AssignmentExpression[0,27] operator="="
      left: Identifier[0,23] name="abcdefghijklmnopaq"
      right: Literal[26,27] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
abcdefghijklmnopaq = 1;
```

## prints {"mode":"minify"}: code

```
abcdefghijklmnopaq=1;
```

## prints {"mode":"copy"}: code

```
abcdefghijklmnop\u0061q = 1;

```
