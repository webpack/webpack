## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] var[15,18] name[19,20] =[21,22] ([23,24] name[24,25] ([25,26] )[26,27] ,[27,28] num[29,30] )[30,31] }[32,33] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,33]
      body: VariableDeclaration[15,31] kind="var"
        declarations: VariableDeclarator[19,31]
          id: Identifier[19,20] name="b"
          init: SequenceExpression[24,30]
            expressions[0]: CallExpression[24,27]
              callee: Identifier[24,25] name="x"
            expressions[1]: Literal[29,30] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var b = (x(), 2);
}
```

## prints {"mode":"minify"}: code

```
function f(){var b=(x(),2)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){x()}
```

## prints {"mode":"copy"}: code

```
function f() { var b = (x(), 2) }

```
