## tokenizes: tokens

```
name[0,5] name[6,12] =[13,14] name[15,24] ([24,25] )[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body[0]: ExpressionStatement[0,5]
    expression: Identifier[0,5] name="using"
  body[1]: ExpressionStatement[6,26]
    expression: AssignmentExpression[6,26] operator="="
      left: Identifier[6,12] name="reader"
      right: CallExpression[15,26]
        callee: Identifier[15,24] name="getReader"
```

## prints {"mode":"beautify"}: code

```
using;
reader = getReader();
```

## prints {"mode":"minify"}: code

```
using;reader=getReader();
```

## prints {"mode":"copy"}: code

```
using
reader = getReader()

```
