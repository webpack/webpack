## tokenizes: tokens

```
name[0,1] =[2,3] name[4,10]="_" ;[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: AssignmentExpression[0,10] operator="="
      left: Identifier[0,1] name="x"
      right: Identifier[4,10] name="_"
```

## prints {"mode":"beautify"}: code

```
x = _;
```

## prints {"mode":"minify"}: code

```
x=_;
```

## prints {"mode":"copy"}: code

```
x = \u005f;
```
