## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] function[12,20] ([20,21] {[21,22] name[23,28] :[28,29] name[30,33] }[34,35] )[35,36] {[37,38] }[38,39] ;[39,40] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: VariableDeclaration[0,40] kind="const"
    declarations: VariableDeclarator[6,39]
      id: Identifier[6,9] name="foo"
      init: FunctionExpression[12,39]
        params: ObjectPattern[21,35]
          properties: Property[23,33] kind="init"
            key: Identifier[23,28] name="async"
            value: Identifier[30,33] name="bar"
        body: BlockStatement[37,39]
```

## prints {"mode":"beautify"}: code

```
const foo = function ({ async: bar }) {};
```

## prints {"mode":"minify"}: code

```
const foo=function({async:bar}){};
```

## prints {"mode":"copy"}: code

```
const foo = function({ async: bar }) {};

```
