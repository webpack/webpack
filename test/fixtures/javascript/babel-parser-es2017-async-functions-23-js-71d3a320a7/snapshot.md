## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] {[10,11] name[12,17] :[17,18] string[19,25|20,24]="test" }[26,27] ;[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: VariableDeclaration[0,28] kind="var"
    declarations: VariableDeclarator[4,27]
      id: Identifier[4,7] name="obj"
      init: ObjectExpression[10,27]
        properties: Property[12,25] kind="init"
          key: Identifier[12,17] name="async"
          value: Literal[19,25] value="test" raw="\"test\""
```

## prints {"mode":"beautify"}: code

```
var obj = { async: "test" };
```

## prints {"mode":"minify"}: code

```
var obj={async:"test"};
```
