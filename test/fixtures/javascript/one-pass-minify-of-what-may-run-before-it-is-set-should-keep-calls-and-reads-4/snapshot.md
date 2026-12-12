## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] )[18,19] {[19,20] comment[20,44|22,42|20,22]/* var[44,47] name[48,49] =[49,50] ([50,51] )[51,52] =>[52,54] {[54,55] }[55,56] }[56,57] name[57,58] ([58,59] )[59,60] }[60,61] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body: FunctionDeclaration[0,61]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,61]
      body[0]: IfStatement[14,57]
        test: Identifier[17,18] name="x"
        consequent: BlockStatement[19,57]
          body: VariableDeclaration[44,56] kind="var"
            declarations: VariableDeclarator[48,56]
              id: Identifier[48,49] name="s"
              init: ArrowFunctionExpression[50,56]
                body: BlockStatement[54,56]
      body[1]: ExpressionStatement[57,60]
        expression: CallExpression[57,60]
          callee: Identifier[57,58] name="s"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  if (x) {
    var s = () => {};
  }
  s();
}
```

## prints {"mode":"minify"}: code

```
function f(x){if(x){var s=()=>{}}s()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x){if(x)var s=()=>{};s()}
```

## prints {"mode":"copy"}: code

```
function f(x){if(x){/*#__NO_SIDE_EFFECTS__*/var s=()=>{}}s()}
```
