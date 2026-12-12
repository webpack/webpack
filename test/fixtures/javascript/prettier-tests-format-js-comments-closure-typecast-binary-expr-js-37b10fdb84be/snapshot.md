## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] name[8,9] ||[10,12] comment[13,34|15,32|13,15]/* ([39,40] name[40,41] )[41,42] ;[42,43] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: VariableDeclaration[0,43] kind="var"
    declarations: VariableDeclarator[4,42]
      id: Identifier[4,5] name="a"
      init: LogicalExpression[8,42] operator="||"
        left: Identifier[8,9] name="b"
        right: Identifier[40,41] name="c"
```

## prints {"mode":"beautify"}: code

```
var a = b || c;
```

## prints {"mode":"minify"}: code

```
var a=b||c;
```

## prints {"mode":"copy"}: code

```
var a = b || /** @type {string} */
    (c);

```
