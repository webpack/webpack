## tokenizes: tokens

```
const[0,5] {[6,7] name[7,12] }[12,13] =[14,15] name[16,23] ([23,24] string[24,38|25,37]="../lang/task" )[38,39] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: VariableDeclaration[0,39] kind="const"
    declarations: VariableDeclarator[6,39]
      id: ObjectPattern[6,13]
        properties: Property[7,12] shorthand kind="init"
          key: Identifier[7,12] name="async"
          value: Identifier[7,12] name="async"
      init: CallExpression[16,39]
        callee: Identifier[16,23] name="require"
        arguments: Literal[24,38] value="../lang/task" raw="'../lang/task'"
```

## prints {"mode":"beautify"}: code

```
const { async } = require("../lang/task");
```

## prints {"mode":"minify"}: code

```
const{async}=require("../lang/task");
```

## prints {"mode":"copy"}: code

```
const {async} = require('../lang/task')

```
