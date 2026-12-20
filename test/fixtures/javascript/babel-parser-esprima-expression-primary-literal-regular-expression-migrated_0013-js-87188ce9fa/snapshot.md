## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] regexp[8,13|9,11|12,13]=/42/g .[13,14] name[14,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: VariableDeclaration[0,18] kind="var"
    declarations: VariableDeclarator[4,18]
      id: Identifier[4,5] name="x"
      init: MemberExpression[8,18]
        object: Literal[8,13] raw="/42/g"
        property: Identifier[14,18] name="test"
```

## prints {"mode":"beautify"}: code

```
var x = /42/g.test;
```

## prints {"mode":"minify"}: code

```
var x=/42/g.test;
```

## prints {"mode":"copy"}: code

```
var x = /42/g.test
```
