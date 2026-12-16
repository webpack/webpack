## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] break[12,22]="break" error[12,22]:invalid-escaped-reserved-word end=12
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: VariableDeclaration[0,28] kind="var"
    declarations: VariableDeclarator[4,27]
      id: Identifier[4,5] name="a"
      init: ObjectExpression[8,27]
        properties: Property[12,25] kind="init"
          key: Identifier[12,22] name="break"
          value: Literal[24,25] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
var a = {
  break: 2,
};
```

## prints {"mode":"minify"}: code

```
var a={break:2};
```

## prints {"mode":"copy"}: code

```
var a = {
  br\u{65}ak: 2
};

```
