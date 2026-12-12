## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] ([12,13] {[13,14] name[15,20] =[21,22] true[23,27] }[28,29] )[29,30] =>[31,33] {[34,35] }[35,36] ;[36,37] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: VariableDeclaration[0,37] kind="const"
    declarations: VariableDeclarator[6,36]
      id: Identifier[6,9] name="foo"
      init: ArrowFunctionExpression[12,36]
        params: ObjectPattern[13,29]
          properties: Property[15,27] shorthand kind="init"
            key: Identifier[15,20] name="async"
            value: AssignmentPattern[15,27]
              left: Identifier[15,20] name="async"
              right: Literal[23,27] value=true raw="true"
        body: BlockStatement[34,36]
```

## prints {"mode":"beautify"}: code

```
const foo = ({ async = true }) => {};
```

## prints {"mode":"minify"}: code

```
const foo=({async=true})=>{};
```

## prints {"mode":"copy"}: code

```
const foo = ({ async = true }) => {};

```
