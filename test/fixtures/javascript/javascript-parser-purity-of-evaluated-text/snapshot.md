## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] [[13,14] name[14,18] .[18,19] name[19,22] ][22,23] ;[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: VariableDeclaration[0,24] kind="const"
    declarations: VariableDeclarator[6,23]
      id: Identifier[6,10] name="list"
      init: ArrayExpression[13,23]
        elements: MemberExpression[14,22]
          object: Identifier[14,18] name="Math"
          property: Identifier[19,22] name="max"
```

## prints {"mode":"beautify"}: code

```
const list = [Math.max];
```

## prints {"mode":"minify"}: code

```
const list=[Math.max];
```
