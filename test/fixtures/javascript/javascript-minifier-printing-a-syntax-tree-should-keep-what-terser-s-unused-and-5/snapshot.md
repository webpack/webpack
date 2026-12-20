## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] ([20,21] )[21,22] =>[22,24] name[24,25] ;[25,26] if[26,28] ([28,29] name[29,30] )[30,31] return[31,37] ;[37,38] class[38,43] name[44,45] {[45,46] }[46,47] return[47,53] name[54,55] ([55,56] )[56,57] }[57,58] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body: FunctionDeclaration[0,58]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,58]
      body[0]: VariableDeclaration[14,26] kind="var"
        declarations: VariableDeclarator[18,25]
          id: Identifier[18,19] name="g"
          init: ArrowFunctionExpression[20,25] expression
            body: Identifier[24,25] name="C"
      body[1]: IfStatement[26,38]
        test: Identifier[29,30] name="x"
        consequent: ReturnStatement[31,38]
      body[2]: ClassDeclaration[38,47]
        id: Identifier[44,45] name="C"
        body: ClassBody[45,47]
      body[3]: ReturnStatement[47,57]
        argument: CallExpression[54,57]
          callee: Identifier[54,55] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  var g = () => C;
  if (x) return;
  class C {}
  return g();
}
```

## prints {"mode":"minify"}: code

```
function f(x){var g=()=>C;if(x)return;class C{}return g()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x){if(x)return;class C{}return C}
```

## prints {"mode":"minify","compress":{"inline":false},"mangle":false}: code

```
function f(x){var g=()=>C;if(x)return;class C{}return g()}
```

## prints {"mode":"copy"}: code

```
function f(x){var g=()=>C;if(x)return;class C{}return g()}
```
