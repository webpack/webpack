## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] name[10,15] name[16,17] =>[18,20] name[21,22] ;[22,23] const[24,29] name[30,31] =[32,33] name[34,35] =>[36,38] name[39,40] ;[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body[0]: VariableDeclaration[0,23] kind="const"
    declarations: VariableDeclarator[6,22]
      id: Identifier[6,7] name="g"
      init: ArrowFunctionExpression[10,22] expression async
        params: Identifier[16,17] name="x"
        body: Identifier[21,22] name="x"
  body[1]: VariableDeclaration[24,41] kind="const"
    declarations: VariableDeclarator[30,40]
      id: Identifier[30,31] name="h"
      init: ArrowFunctionExpression[34,40] expression
        params: Identifier[34,35] name="x"
        body: Identifier[39,40] name="x"
```

## prints {"mode":"beautify"}: code

```
const g = async (x) => x;
const h = (x) => x;
```

## prints {"mode":"minify"}: code

```
const g=async x=>x;const h=x=>x;
```

## prints {"mode":"copy"}: code

```
const g = async x => x; const h = x => x;
```
