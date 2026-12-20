## tokenizes: tokens

```
var[0,3] name[4,6] =[7,8] name[9,14] ([14,15] name[15,16] )[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: VariableDeclaration[0,17] kind="var"
    declarations: VariableDeclarator[4,17]
      id: Identifier[4,6] name="ok"
      init: CallExpression[9,17]
        callee: Identifier[9,14] name="async"
        arguments: Identifier[15,16] name="x"
```

## prints {"mode":"beautify"}: code

```
var ok = async(x);
```

## prints {"mode":"minify"}: code

```
var ok=async(x);
```

## prints {"mode":"copy"}: code

```
var ok = async(x)
```
