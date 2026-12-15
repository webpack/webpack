## tokenizes: tokens

```
name[0,6] .[6,7] name[7,8] =[9,10] name[11,12] ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: AssignmentExpression[0,12] operator="="
      left: MemberExpression[0,8]
        object: Identifier[0,6] name="window"
        property: Identifier[7,8] name="v"
      right: Identifier[11,12] name="y"
```

## prints {"mode":"beautify"}: code

```
window.v = y;
```

## prints {"mode":"minify"}: code

```
window.v=y;
```

## prints {"mode":"minify","compress":{},"mangle":{},"enclose":true}: code

```
(function(){window.v=y})();
```
