## tokenizes: tokens

```
name[0,6] =[7,8] ([9,10] function[10,18] name[19,20] ([20,21] )[21,22] {[23,24] return[25,31] function[32,40] ([41,42] )[42,43] {[44,45] return[46,52] name[53,57] ([57,58] string[58,68|59,67]="typeof f" )[68,69] }[70,71] }[72,73] )[73,74] ([74,75] )[75,76] ([76,77] )[77,78] ;[78,79] end=79
```

## parses: tree

```
Program[0,79] sourceType="module"
  body: ExpressionStatement[0,79]
    expression: AssignmentExpression[0,78] operator="="
      left: Identifier[0,6] name="result"
      right: CallExpression[9,78]
        callee: CallExpression[9,76]
          callee: FunctionExpression[10,73]
            id: Identifier[19,20] name="f"
            body: BlockStatement[23,73]
              body: ReturnStatement[25,71]
                argument: FunctionExpression[32,71]
                  body: BlockStatement[44,71]
                    body: ReturnStatement[46,69]
                      argument: CallExpression[53,69]
                        callee: Identifier[53,57] name="eval"
                        arguments: Literal[58,68] value="typeof f" raw="\"typeof f\""
```

## prints {"mode":"beautify"}: code

```
result =
  function f() {
    return function () {
      return eval("typeof f");
    };
  }()();
```

## prints {"mode":"minify"}: code

```
result=function f(){return function(){return eval("typeof f")}}()();
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
result=function f(){return function(){return eval("typeof f")}}()();
```

## prints {"mode":"copy"}: code

```
result = (function f() { return function () { return eval("typeof f") } })()();
```
