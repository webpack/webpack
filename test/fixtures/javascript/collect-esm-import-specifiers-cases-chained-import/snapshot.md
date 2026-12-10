## tokenizes: tokens

```
import[0,6] ([6,7] string[7,12|8,11]="./a" )[12,13] .[13,14] name[14,18] ([18,19] ([19,20] )[20,21] =>[22,24] import[25,31] ([31,32] string[32,37|33,36]="./b" )[37,38] )[38,39] ;[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: ExpressionStatement[0,40]
    expression: CallExpression[0,39]
      callee: MemberExpression[0,18]
        object: ImportExpression[0,13]
          source: Literal[7,12] value="./a" raw="\"./a\""
        property: Identifier[14,18] name="then"
      arguments: ArrowFunctionExpression[19,38] expression
        body: ImportExpression[25,38]
          source: Literal[32,37] value="./b" raw="\"./b\""
```

## prints {"mode":"beautify"}: code

```
import("./a").then(() => import("./b"));
```

## prints {"mode":"minify"}: code

```
import("./a").then(()=>import("./b"));
```
