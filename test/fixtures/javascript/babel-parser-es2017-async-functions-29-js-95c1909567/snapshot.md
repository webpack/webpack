## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] function[12,20] ([20,21] {[21,22] name[23,28] =[29,30] true[31,35] }[36,37] )[37,38] {[39,40] }[40,41] ;[41,42] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: VariableDeclaration[0,42] kind="const"
    declarations: VariableDeclarator[6,41]
      id: Identifier[6,9] name="foo"
      init: FunctionExpression[12,41]
        params: ObjectPattern[21,37]
          properties: Property[23,35] shorthand kind="init"
            key: Identifier[23,28] name="async"
            value: AssignmentPattern[23,35]
              left: Identifier[23,28] name="async"
              right: Literal[31,35] value=true raw="true"
        body: BlockStatement[39,41]
```

## prints {"mode":"beautify"}: code

```
const foo = function ({ async = true }) {};
```

## prints {"mode":"minify"}: code

```
const foo=function({async=true}){};
```

## prints {"mode":"copy"}: code

```
const foo = function({ async = true }) {};

```
