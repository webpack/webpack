## tokenizes: tokens

```
import[0,6] ([6,7] string[10,90|11,89]="myreallylongdynamicallyloadedmodulenamemyreallylongdynamicallyloadedmodulename" )[91,92] ;[92,93] end=94
```

## parses: tree

```
Program[0,94] sourceType="module"
  body: ExpressionStatement[0,93]
    expression: ImportExpression[0,92]
      source: Literal[10,90] value="myreallylongdynamicallyloadedmodulenamemyreallylongdynamicallyloadedmodulename" raw="'myreallylongdynamicallyloadedmodulenamemyreallylongdynamicallyloadedmodulename'"
```

## prints {"mode":"beautify"}: code

```
import("myreallylongdynamicallyloadedmodulenamemyreallylongdynamicallyloadedmodulename");
```

## prints {"mode":"copy"}: code

```
import(
  'myreallylongdynamicallyloadedmodulenamemyreallylongdynamicallyloadedmodulename'
);

```
