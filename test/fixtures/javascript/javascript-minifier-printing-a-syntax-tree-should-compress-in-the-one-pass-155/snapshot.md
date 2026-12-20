## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[15,17] ([18,19] num[19,20] )[20,21] name[22,23] ([23,24] )[24,25] ;[25,26] name[27,31] .[31,32] name[32,34] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: FunctionDeclaration[0,36]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,36]
      body[0]: IfStatement[15,26]
        test: Literal[19,20] value=0 raw="0"
        consequent: ExpressionStatement[22,26]
          expression: CallExpression[22,25]
            callee: Identifier[22,23] name="x"
      body[1]: ExpressionStatement[27,34]
        expression: MemberExpression[27,34]
          object: Identifier[27,31] name="Math"
          property: Identifier[32,34] name="PI"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  if (0) x();
  Math.PI;
}
```

## prints {"mode":"minify"}: code

```
function f(a){if(0)x();Math.PI}
```

## prints {"mode":"minify","compress":{"toplevel":false,"builtins_ecma":2020},"mangle":{"toplevel":false},"format":{"comments":false}}: code

```
function f(f){}
```

## prints {"mode":"copy"}: code

```
function f(a){ if (0) x(); Math.PI }
```
