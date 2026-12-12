## tokenizes: tokens

```
name[0,5] name[6,7] =[8,9] name[10,13] ([13,14] )[14,15] ;[15,16] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: VariableDeclaration[0,16] kind="using"
    declarations: VariableDeclarator[6,15]
      id: Identifier[6,7] name="x"
      init: CallExpression[10,15]
        callee: Identifier[10,13] name="bar"
```

## prints {"mode":"beautify"}: code

```
using x = bar();
```

## prints {"mode":"minify"}: code

```
using x=bar();
```

## prints {"mode":"copy"}: code

```
using x = bar();

```
