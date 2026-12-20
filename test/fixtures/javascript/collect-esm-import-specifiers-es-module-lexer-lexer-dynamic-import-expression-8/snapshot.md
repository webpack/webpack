## tokenizes: tokens

```
import[0,6] ([6,7] {[7,8] name[9,10] ,[10,11] name[12,13] }[14,15] ,[15,16] name[17,27] )[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ExpressionStatement[0,28]
    expression: ImportExpression[0,28]
      source: ObjectExpression[7,15]
        properties[0]: Property[9,10] shorthand kind="init"
          key: Identifier[9,10] name="x"
          value: Identifier[9,10] name="x"
        properties[1]: Property[12,13] shorthand kind="init"
          key: Identifier[12,13] name="y"
          value: Identifier[12,13] name="y"
      options: Identifier[17,27] name="attributes"
```

## prints {"mode":"beautify"}: code

```
import({ x: x, y: y }, attributes);
```

## prints {"mode":"minify"}: code

```
import({x:x,y:y},attributes);
```

## prints {"mode":"copy"}: code

```
import({ x, y }, attributes)
```
