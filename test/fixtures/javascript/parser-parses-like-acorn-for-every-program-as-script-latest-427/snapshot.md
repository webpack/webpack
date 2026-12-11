## tokenizes: tokens

```
name[0,1] =[2,3] name[4,14]="async" function[15,23] name[24,25] ([25,26] )[26,27] {[28,29] }[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,14] operator="="
      left: Identifier[0,1] name="x"
      right: Identifier[4,14] name="async"
  body[1]: FunctionDeclaration[15,30]
    id: Identifier[24,25] name="f"
    body: BlockStatement[28,30]
```

## prints {"mode":"beautify"}: code

```
x = async;
function f() {}
```

## prints {"mode":"minify"}: code

```
x=async;function f(){}
```

## prints {"mode":"copy"}: code

```
x = \u0061sync
function f() {}
```
