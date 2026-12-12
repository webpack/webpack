## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] {[10,11] name[11,16] ,[16,17] name[18,21] }[21,22] ;[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: VariableDeclaration[0,23] kind="const"
    declarations: VariableDeclarator[6,22]
      id: Identifier[6,7] name="x"
      init: ObjectExpression[10,22]
        properties[0]: Property[11,16] shorthand kind="init"
          key: Identifier[11,16] name="async"
          value: Identifier[11,16] name="async"
        properties[1]: Property[18,21] shorthand kind="init"
          key: Identifier[18,21] name="bar"
          value: Identifier[18,21] name="bar"
```

## prints {"mode":"beautify"}: code

```
const x = { async: async, bar: bar };
```

## prints {"mode":"minify"}: code

```
const x={async:async,bar:bar};
```

## prints {"mode":"copy"}: code

```
const x = {async, bar};

```
