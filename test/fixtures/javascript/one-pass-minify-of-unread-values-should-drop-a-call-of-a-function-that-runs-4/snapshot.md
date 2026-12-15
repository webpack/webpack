## tokenizes: tokens

```
([0,1] function[1,9] *[9,10] ([10,11] name[11,12] =[12,13] name[13,14] ([14,15] )[15,16] )[16,17] {[17,18] }[18,19] )[19,20] ([20,21] )[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: CallExpression[0,22]
      callee: FunctionExpression[1,19] generator
        params: AssignmentPattern[11,16]
          left: Identifier[11,12] name="a"
          right: CallExpression[13,16]
            callee: Identifier[13,14] name="f"
        body: BlockStatement[17,19]
```

## prints {"mode":"beautify"}: code

```
(function*(a = f()) {})();
```

## prints {"mode":"minify"}: code

```
(function*(a=f()){})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(function*(a=f()){})();
```

## prints {"mode":"copy"}: code

```
(function*(a=f()){})()
```
