## tokenizes: tokens

```
import[0,6] .[6,7] name[7,12] ([12,13] string[13,16|14,15]="x" )[16,17] .[17,18] name[18,22] ([22,23] ([23,24] )[24,25] =>[26,28] {[29,30] }[30,31] )[31,32] ;[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExpressionStatement[0,33]
    expression: CallExpression[0,32]
      callee: MemberExpression[0,22]
        object: ImportExpression[0,17] phase="defer"
          source: Literal[13,16] value="x" raw="\"x\""
        property: Identifier[18,22] name="then"
      arguments: ArrowFunctionExpression[23,31]
        body: BlockStatement[29,31]
```

## prints {"mode":"beautify"}: code

```
import.defer("x").then(() => {});
```

## prints {"mode":"minify"}: code

```
import.defer("x").then(()=>{});
```
