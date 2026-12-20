## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] name[10,13] ?[14,15] ([16,17] name[17,20] )[20,21] :[22,23] name[24,30] ;[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: VariableDeclaration[0,31] kind="var"
    declarations: VariableDeclarator[4,30]
      id: Identifier[4,7] name="foo"
      init: ConditionalExpression[10,30]
        test: Identifier[10,13] name="bar"
        consequent: Identifier[17,20] name="foo"
        alternate: Identifier[24,30] name="number"
```

## prints {"mode":"beautify"}: code

```
var foo = bar ? foo : number;
```

## prints {"mode":"minify"}: code

```
var foo=bar?foo:number;
```

## prints {"mode":"copy"}: code

```
var foo = bar ? (foo) : number;
```
