## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[15,17] ([18,19] num[19,20] )[20,21] {[22,23] name[24,25] =[26,27] function[28,36] ([36,37] )[37,38] {[38,39] var[40,43] name[44,45] }[46,47] }[48,49] return[50,56] name[57,58] }[59,60] end=60
```

## parses: tree

```
Program[0,60] sourceType="module"
  body: FunctionDeclaration[0,60]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,60]
      body[0]: IfStatement[15,49]
        test: Literal[19,20] value=0 raw="0"
        consequent: BlockStatement[22,49]
          body: ExpressionStatement[24,47]
            expression: AssignmentExpression[24,47] operator="="
              left: Identifier[24,25] name="a"
              right: FunctionExpression[28,47]
                body: BlockStatement[38,47]
                  body: VariableDeclaration[40,45] kind="var"
                    declarations: VariableDeclarator[44,45]
                      id: Identifier[44,45] name="z"
      body[1]: ReturnStatement[50,58]
        argument: Identifier[57,58] name="a"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  if (0) {
    a =
      function() {
        var z;
      };
  }
  return a;
}
```

## prints {"mode":"minify"}: code

```
function f(a){if(0){a=function(){var z}}return a}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){return n}
```

## prints {"mode":"copy"}: code

```
function f(a){ if (0) { a = function(){ var z } } return a }
```
