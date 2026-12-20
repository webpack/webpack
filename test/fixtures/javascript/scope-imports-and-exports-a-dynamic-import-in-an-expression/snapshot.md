## tokenizes: tokens

```
import[0,6] ([6,7] string[7,10|8,9]="m" )[10,11] .[11,12] name[12,16] ([16,17] name[17,18] =>[19,21] name[22,23] )[23,24] ;[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExpressionStatement[0,25]
    expression: CallExpression[0,24]
      callee: MemberExpression[0,16]
        object: ImportExpression[0,11]
          source: Literal[7,10] value="m" raw="'m'"
        property: Identifier[12,16] name="then"
      arguments: ArrowFunctionExpression[17,23] expression
        params: Identifier[17,18] name="x"
        body: Identifier[22,23] name="x"
```

## prints {"mode":"beautify"}: code

```
import("m").then((x) => x);
```

## prints {"mode":"minify"}: code

```
import("m").then(x=>x);
```

## prints {"mode":"copy"}: code

```
import('m').then(x => x);
```
