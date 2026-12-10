## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] ([10,11] )[11,12] =>[13,15] import[16,22] ([22,23] string[23,28|24,27]="./a" )[28,29] ;[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: VariableDeclaration[0,30] kind="const"
    declarations: VariableDeclarator[6,29]
      id: Identifier[6,7] name="f"
      init: ArrowFunctionExpression[10,29] expression
        body: ImportExpression[16,29]
          source: Literal[23,28] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
const f = () => import("./a");
```

## prints {"mode":"minify"}: code

```
const f=()=>import("./a");
```
