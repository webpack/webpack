## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] name[12,13] =>[14,16] name[17,18] ;[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: VariableDeclaration[0,19] kind="var"
    declarations: VariableDeclarator[4,18]
      id: Identifier[4,9] name="arrow"
      init: ArrowFunctionExpression[12,18] expression
        params: Identifier[12,13] name="a"
        body: Identifier[17,18] name="a"
```

## prints {"mode":"beautify"}: code

```
var arrow = (a) => a;
```

## prints {"mode":"minify"}: code

```
var arrow=a=>a;
```

## prints {"mode":"copy"}: code

```
var arrow = a => a;
```
